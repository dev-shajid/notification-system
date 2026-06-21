import { Worker, Job } from "bullmq";
import { redisConnection } from "../../../config/redis";
import { NOTIFICATION_QUEUE } from "../queues/notification.queue";
import { NotificationEvent } from "../../../types";
import { processNotificationEvent } from "../notification.service";

export function startNotificationWorker() {
  const worker = new Worker<NotificationEvent>(
    NOTIFICATION_QUEUE,
    async (job: Job<NotificationEvent>) => {
      await processNotificationEvent(job.data);
    },
    {
      connection: redisConnection,
      concurrency: 5, // process up to 5 events in parallel
    }
  );

  worker.on("completed", (job) => {
    console.log(`[worker] job ${job.id} completed`);
  });

  worker.on("failed", (job, err) => {
    console.error(`[worker] job ${job?.id} failed:`, err.message);
  });

  return worker;
}
