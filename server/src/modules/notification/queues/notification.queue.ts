import { Queue } from "bullmq";
import { redisConnection } from "../../../config/redis";
import { NotificationEvent } from "../../../types";

export const NOTIFICATION_QUEUE = "notifications";

export const notificationQueue = new Queue<NotificationEvent>(NOTIFICATION_QUEUE, {
  connection: redisConnection,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: "exponential", delay: 2000 },
    removeOnComplete: 1000, // keep last 1000 for inspection
    removeOnFail: 5000,
  },
});

/**
 * Single entry point any service in the monolith calls to trigger a notification.
 * This is the ONLY coupling point between business logic and the notification system —
 * callers never touch channels, templates, or providers directly.
 */
export async function enqueueNotification(event: NotificationEvent) {
  await notificationQueue.add("send-notification", event, {
    jobId: event.eventId, // BullMQ-level dedupe too
  });
}
