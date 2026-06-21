import { v4 as uuidv4 } from "uuid";
import { enqueueNotification } from "./queues/notification.queue";
import { NotificationChannel } from "../../types";

interface TriggerNotificationInput {
  userId: string;
  type: string;
  title: string;
  body: string;
  metadata?: Record<string, unknown>;
  channels?: NotificationChannel[];
}

/**
 * This is the ONLY function the rest of the app (user service, order service, etc.)
 * should call to send a notification. It just enqueues — never sends synchronously.
 */
export async function triggerNotification(input: TriggerNotificationInput): Promise<string> {
  const eventId = uuidv4();

  await enqueueNotification({
    eventId,
    userId: input.userId,
    type: input.type,
    title: input.title,
    body: input.body,
    metadata: input.metadata,
    channels: input.channels,
  });

  return eventId;
}
