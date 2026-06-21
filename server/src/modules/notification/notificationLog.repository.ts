import { query, queryOne } from "../../db/pool";
import { DeliveryStatus, NotificationChannel } from "../../types";

export const notificationLogRepository = {
  /**
   * Attempts to claim a (eventId, channel) pair as 'pending'.
   * Returns null if it already exists (i.e. already processed/processing) -> idempotency guard.
   */
  async claim(eventId: string, userId: string, channel: NotificationChannel) {
    return queryOne(
      `INSERT INTO notification_logs (event_id, user_id, channel, status)
       VALUES ($1, $2, $3, 'pending')
       ON CONFLICT (event_id, channel) DO NOTHING
       RETURNING *`,
      [eventId, userId, channel]
    );
  },

  async updateStatus(eventId: string, channel: NotificationChannel, status: DeliveryStatus, error?: string) {
    return queryOne(
      `UPDATE notification_logs
       SET status = $3, error = $4, updated_at = now()
       WHERE event_id = $1 AND channel = $2
       RETURNING *`,
      [eventId, channel, status, error ?? null]
    );
  },

  async listForEvent(eventId: string) {
    return query(`SELECT * FROM notification_logs WHERE event_id = $1`, [eventId]);
  },
};
