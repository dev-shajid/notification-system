"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useNotifications } from "@/hooks/use-notifications";
import { NotificationItem } from "./notification-item";
import { BellOff } from "lucide-react";

export function NotificationList() {
  const { data, isLoading, isError } = useNotifications();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>
          {data ? `${data.unreadCount} unread` : "Loading your notifications"}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading && (
          <div className="space-y-2 p-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-16 animate-pulse rounded-md bg-muted" />
            ))}
          </div>
        )}

        {isError && (
          <p className="p-4 text-sm text-destructive">Failed to load notifications.</p>
        )}

        {data && data.items.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-10 text-muted-foreground">
            <BellOff className="h-8 w-8" />
            <p className="text-sm">No notifications yet</p>
          </div>
        )}

        {data?.items.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} />
        ))}
      </CardContent>
    </Card>
  );
}
