export interface User {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  created_at: Date;
}

export interface NotificationPreference {
  user_id: string;
  email_enabled: boolean;
  in_app_enabled: boolean;
  socket_enabled: boolean;
}

export interface NotificationRecord {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string;
  metadata: Record<string, unknown>;
  is_read: boolean;
  created_at: Date;
}

export type NotificationChannel = "email" | "in_app" | "socket";
export type DeliveryStatus = "pending" | "sent" | "failed" | "delivered";

// The single payload shape used everywhere: API -> Queue -> Worker -> Channels
export interface NotificationEvent {
  eventId: string;       // idempotency key, generated at trigger time
  userId: string;
  type: string;          // e.g. 'welcome', 'order.placed'
  title: string;
  body: string;
  metadata?: Record<string, unknown>;
  channels?: NotificationChannel[]; // optional override; default = all enabled prefs
}
