import { createServer } from "http";
import { createApp } from "./app";
import { env } from "./config/env";
import { initSocketServer } from "./sockets/socket.server";
import { startNotificationWorker } from "./modules/notification/workers/notification.worker";

const app = createApp();
const httpServer = createServer(app);

initSocketServer(httpServer);
startNotificationWorker();

httpServer.listen(env.port, () => {
  console.log(`Server running on port ${env.port}`);
});
