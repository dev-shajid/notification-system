import { api } from "./api-client";
import {
  NotificationListResponse,
  NotificationPreference,
  NotificationRecord,
  TriggerNotificationInput,
} from "@/types";

export const notificationApi = {
  async list(limit = 20, offset = 0): Promise<NotificationListResponse> {
    const { data } = await api.get<NotificationListResponse>("/notifications", {
      params: { limit, offset },
    });
    return data;
  },

  async markRead(id: string): Promise<NotificationRecord> {
    const { data } = await api.patch<NotificationRecord>(`/notifications/${id}/read`);
    return data;
  },

  async getPreferences(): Promise<NotificationPreference> {
    const { data } = await api.get<NotificationPreference>("/notifications/preferences");
    return data;
  },

  async updatePreferences(updates: Partial<NotificationPreference>): Promise<NotificationPreference> {
    const { data } = await api.patch<NotificationPreference>("/notifications/preferences", updates);
    return data;
  },

  async trigger(payload: TriggerNotificationInput): Promise<{ eventId: string; status: string }> {
    const { data } = await api.post<{ eventId: string; status: string }>("/notifications/trigger", payload);
    return data;
  },
};
