import { ChannelSender } from "./channel.interface";
import { emailChannel } from "./email.channel";
import { inAppChannel } from "./inApp.channel";
import { socketChannel } from "./socket.channel";
import { NotificationChannel } from "../../../types";

export const channelRegistry: Record<NotificationChannel, ChannelSender> = {
  email: emailChannel,
  in_app: inAppChannel,
  socket: socketChannel,
};
