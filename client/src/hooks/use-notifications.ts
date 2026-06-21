import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationApi } from "@/lib/notification-api";
import { NotificationPreference, TriggerNotificationInput } from "@/types";
import { useAuth } from "@/providers/auth-provider";

export function useNotifications(limit = 20, offset = 0) {
  const { token } = useAuth();
  return useQuery({
    queryKey: ["notifications", limit, offset],
    queryFn: () => notificationApi.list(limit, offset),
    enabled: !!token,
  });
}

export function useMarkAsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => notificationApi.markRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}

export function usePreferences() {
  const { token } = useAuth();
  return useQuery({
    queryKey: ["preferences"],
    queryFn: () => notificationApi.getPreferences(),
    enabled: !!token,
  });
}

export function useUpdatePreferences() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (updates: Partial<NotificationPreference>) => notificationApi.updatePreferences(updates),
    onSuccess: (data) => {
      queryClient.setQueryData(["preferences"], data);
    },
  });
}

export function useTriggerNotification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: TriggerNotificationInput) => notificationApi.trigger(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}
