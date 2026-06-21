import { query, queryOne } from "../../db/pool";
import { User } from "../../types";

export const userRepository = {
  async create(name: string, email: string, passwordHash: string): Promise<User> {
    const rows = await query<User>(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [name, email, passwordHash]
    );
    return rows[0];
  },

  async findByEmail(email: string): Promise<User | null> {
    return queryOne<User>(`SELECT * FROM users WHERE email = $1`, [email]);
  },

  async findById(id: string): Promise<User | null> {
    return queryOne<User>(`SELECT * FROM users WHERE id = $1`, [id]);
  },
};
