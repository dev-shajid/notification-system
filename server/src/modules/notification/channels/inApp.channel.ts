import { ChannelSender } from "./channel.interface";
import { NotificationEvent } from "../../../types";
import { notificationRepository } from "../notification.repository";

export const inAppChannel: ChannelSender = {
  name: "in_app",

  async send(event: NotificationEvent): Promise<void> {
    await notificationRepository.create(
      event.userId,
      event.type,
      event.title,
      event.body,
      event.metadata ?? {}
    );
  },
};
