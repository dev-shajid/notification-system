import jwt from "jsonwebtoken";
import { CredentialsStrategy } from "auth-pipeline";
import { userRepository } from "./user.repository";
import { preferenceRepository } from "../notification/preference.repository";
import { env } from "../../config/env";
import { triggerNotification } from "../notification/notificationTrigger.service";

export const authService = {
  async register(name: string, email: string, password: string) {
    const existing = await userRepository.findByEmail(email);
    if (existing) throw new Error("Email already registered");

    const passwordHash = await CredentialsStrategy.hash(password);
    const user = await userRepository.create(name, email, passwordHash);
    await preferenceRepository.createDefault(user.id);

    // Fire-and-forget: this just enqueues, doesn't block registration response
    await triggerNotification({
      userId: user.id,
      type: "welcome",
      title: "Welcome aboard!",
      body: `Hi ${user.name}, your account has been created successfully.`,
    });

    const token = jwt.sign({ userId: user.id }, env.jwtSecret, { expiresIn: "7d" });
    return { user: { id: user.id, name: user.name, email: user.email }, token };
  },
};
