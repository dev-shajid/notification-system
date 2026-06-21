import { NotificationEvent, NotificationChannel } from "../../types";
import { preferenceRepository } from "./preference.repository";
import { notificationLogRepository } from "./notificationLog.repository";
import { channelRegistry } from "./channels/channel.registry";

const ALL_CHANNELS: NotificationChannel[] = ["email", "in_app", "socket"];

/**
 * Resolves which channels to actually send to: explicit override on the event,
 * filtered by the user's saved preferences.
 */
async function resolveChannels(event: NotificationEvent): Promise<NotificationChannel[]> {
  const prefs = await preferenceRepository.getByUserId(event.userId);
  const requested = event.channels ?? ALL_CHANNELS;

  const filtered = !prefs
    ? requested // no prefs row yet -> default to requested/all
    : requested.filter((channel) => {
      if (channel === "email") return prefs.email_enabled;
      if (channel === "in_app") return prefs.in_app_enabled;
      if (channel === "socket") return prefs.socket_enabled;
      return false;
    });

  // Keep DB persistence as source of truth for notification history.
  // Real-time/socket and email can be toggled, but storage should remain reliable.
  return filtered.includes("in_app") ? filtered : ["in_app", ...filtered];
}

/**
 * Called once per NotificationEvent by the BullMQ worker.
 * Fans out to each resolved channel, with per-channel idempotency + logging.
 * One channel failing does not block the others.
 */
export async function processNotificationEvent(event: NotificationEvent): Promise<void> {
  const channels = await resolveChannels(event);

  await Promise.all(
    channels.map(async (channelName) => {
      const claimed = await notificationLogRepository.claim(event.eventId, event.userId, channelName);
      if (!claimed) return; // already processed (idempotency) -> skip silently

      const sender = channelRegistry[channelName];

      try {
        await sender.send(event);
        await notificationLogRepository.updateStatus(event.eventId, channelName, "sent");
      } catch (err: any) {
        await notificationLogRepository.updateStatus(event.eventId, channelName, "failed", err?.message);
        throw err; // rethrow so BullMQ can retry the job (idempotency guard prevents double-send on retry for already-sent channels)
      }
    })
  );
}
