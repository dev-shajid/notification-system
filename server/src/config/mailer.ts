import nodemailer from "nodemailer";
import { env } from "../config/env";

export const mailTransport = nodemailer.createTransport({
  host: env.smtp.host,
  port: env.smtp.port,
  auth: {
    user: env.smtp.user,
    pass: env.smtp.pass,
  },
});
