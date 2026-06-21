import { ChannelSender } from "./channel.interface";
import { NotificationEvent } from "../../../types";
import { getSocketServer } from "../../../sockets/socket.registry";

export const socketChannel: ChannelSender = {
  name: "socket",

  async send(event: NotificationEvent): Promise<void> {
    const io = getSocketServer();
    io.to(`user:${event.userId}`).emit("notification", {
      type: event.type,
      title: event.title,
      body: event.body,
      metadata: event.metadata ?? {},
      createdAt: new Date().toISOString(),
    });
    // Note: no DB write here, no delivery guarantee if user is offline.
    // That's why in_app channel exists separately as the durable record.
  },
};
