import { NotificationEvent } from "../../../types";

export interface ChannelSender {
  readonly name: "email" | "in_app" | "socket";
  send(event: NotificationEvent): Promise<void>;
}
