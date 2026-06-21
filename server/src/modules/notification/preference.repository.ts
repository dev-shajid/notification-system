import { query, queryOne } from "../../db/pool";
import { NotificationPreference } from "../../types";

export const preferenceRepository = {
  async createDefault(userId: string): Promise<NotificationPreference> {
    const rows = await query<NotificationPreference>(
      `INSERT INTO notification_preferences (user_id)
       VALUES ($1)
       RETURNING *`,
      [userId]
    );
    return rows[0];
  },

  async getByUserId(userId: string): Promise<NotificationPreference | null> {
    return queryOne<NotificationPreference>(
      `SELECT * FROM notification_preferences WHERE user_id = $1`,
      [userId]
    );
  },

  async update(
    userId: string,
    updates: Partial<Pick<NotificationPreference, "email_enabled" | "in_app_enabled" | "socket_enabled">>
  ): Promise<NotificationPreference | null> {
    const fields = Object.keys(updates);
    if (fields.length === 0) return this.getByUserId(userId);

    const setClause = fields.map((f, i) => `${f} = $${i + 2}`).join(", ");
    const values = fields.map((f) => (updates as any)[f]);

    return queryOne<NotificationPreference>(
      `UPDATE notification_preferences
       SET ${setClause}, updated_at = now()
       WHERE user_id = $1
       RETURNING *`,
      [userId, ...values]
    );
  },
};
