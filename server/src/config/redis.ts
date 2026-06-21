import { Redis } from "ioredis";
import { env } from "../config/env";

export const redisConnection = new Redis({
  host: env.redisHost,
  port: env.redisPort,
  maxRetriesPerRequest: null, // required by BullMQ
});

redisConnection.on("error", (err) => {
  console.error("[redis] connection error", err);
});
