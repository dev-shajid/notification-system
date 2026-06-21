import { Response } from "express";
import { AuthedRequest } from "../../middlewares/auth.middleware";
import { notificationRepository } from "./notification.repository";
import { preferenceRepository } from "./preference.repository";
import { triggerNotification } from "./notificationTrigger.service";

export const notificationController = {
  async list(req: AuthedRequest, res: Response) {
    const userId = req.userId!;
    const limit = parseInt((req.query.limit as string) || "20", 10);
    const offset = parseInt((req.query.offset as string) || "0", 10);

    const [items, unreadCount] = await Promise.all([
      notificationRepository.listForUser(userId, limit, offset),
      notificationRepository.unreadCount(userId),
    ]);

    res.json({ items, unreadCount });
  },

  async markRead(req: AuthedRequest, res: Response) {
    const userId = req.userId!;
    const { id } = req.params;
    const updated = await notificationRepository.markAsRead(id, userId);
    if (!updated) return res.status(404).json({ error: "Notification not found" });
    res.json(updated);
  },

  async getPreferences(req: AuthedRequest, res: Response) {
    const prefs = await preferenceRepository.getByUserId(req.userId!);
    res.json(prefs);
  },

  async updatePreferences(req: AuthedRequest, res: Response) {
    const updated = await preferenceRepository.update(req.userId!, req.body);
    res.json(updated);
  },

  // Manual trigger endpoint - useful for testing, or for other modules calling over HTTP
  async trigger(req: AuthedRequest, res: Response) {
    const { type, title, body, metadata, channels } = req.body;
    const eventId = await triggerNotification({
      userId: req.userId!,
      type,
      title,
      body,
      metadata,
      channels,
    });
    res.status(202).json({ eventId, status: "queued" });
  },
};
