import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  password: z.string().min(6),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const triggerNotificationSchema = z.object({
  type: z.string().min(1),
  title: z.string().min(1).max(200),
  body: z.string().min(1),
  metadata: z.record(z.unknown()).optional(),
  channels: z.array(z.enum(["email", "in_app", "socket"])).optional(),
});

export const updatePreferencesSchema = z.object({
  email_enabled: z.boolean().optional(),
  in_app_enabled: z.boolean().optional(),
  socket_enabled: z.boolean().optional(),
});
