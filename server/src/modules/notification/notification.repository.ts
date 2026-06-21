import { query, queryOne } from "../../db/pool";
import { NotificationRecord } from "../../types";

export const notificationRepository = {
  async create(
    userId: string,
    type: string,
    title: string,
    body: string,
    metadata: Record<string, unknown> = {}
  ): Promise<NotificationRecord> {
    const rows = await query<NotificationRecord>(
      `INSERT INTO notifications (user_id, type, title, body, metadata)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [userId, type, title, body, JSON.stringify(metadata)]
    );
    return rows[0];
  },

  async listForUser(userId: string, limit = 20, offset = 0): Promise<NotificationRecord[]> {
    return query<NotificationRecord>(
      `SELECT * FROM notifications
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );
  },

  async markAsRead(id: string, userId: string): Promise<NotificationRecord | null> {
    return queryOne<NotificationRecord>(
      `UPDATE notifications
       SET is_read = true
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
      [id, userId]
    );
  },

  async unreadCount(userId: string): Promise<number> {
    const row = await queryOne<{ count: string }>(
      `SELECT COUNT(*) as count FROM notifications WHERE user_id = $1 AND is_read = false`,
      [userId]
    );
    return row ? parseInt(row.count, 10) : 0;
  },
};
