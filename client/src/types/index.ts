export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface NotificationRecord {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string;
  metadata: Record<string, unknown>;
  is_read: boolean;
  created_at: string;
}

export interface NotificationListResponse {
  items: NotificationRecord[];
  unreadCount: number;
}

export interface NotificationPreference {
  user_id: string;
  email_enabled: boolean;
  in_app_enabled: boolean;
  socket_enabled: boolean;
}

export type NotificationChannel = "email" | "in_app" | "socket";

export interface TriggerNotificationInput {
  type: string;
  title: string;
  body: string;
  metadata?: Record<string, unknown>;
  channels?: NotificationChannel[];
}

export interface SocketNotificationPayload {
  type: string;
  title: string;
  body: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}
