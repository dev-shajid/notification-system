import { ChannelSender } from "./channel.interface";
import { NotificationEvent } from "../../../types";
import { mailTransport } from "../../../config/mailer";
import { env } from "../../../config/env";
import { userRepository } from "../../user/user.repository";
import { renderEmailTemplate } from "../templates/email.templates";

export const emailChannel: ChannelSender = {
  name: "email",

  async send(event: NotificationEvent): Promise<void> {
    const user = await userRepository.findById(event.userId);
    if (!user) throw new Error(`User ${event.userId} not found`);

    console.log(`Send email to ${user.email} for event ${event.eventId}`);
    // const html = renderEmailTemplate(event);

    // await mailTransport.sendMail({
    //   from: env.smtp.from,
    //   to: user.email,
    //   subject: event.title,
    //   html,
    // });
  },
};
