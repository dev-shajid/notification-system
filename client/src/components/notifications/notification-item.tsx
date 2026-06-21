"use client";

import { formatDistanceToNow } from "@/lib/format-date";
import { NotificationRecord } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useMarkAsRead } from "@/hooks/use-notifications";

export function NotificationItem({ notification }: { notification: NotificationRecord }) {
  const markAsRead = useMarkAsRead();

  return (
    <div
      className={cn(
        "flex items-start justify-between gap-4 border-b px-4 py-3 last:border-b-0",
        !notification.is_read && "bg-accent/40"
      )}
    >
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          {!notification.is_read && <span className="h-2 w-2 rounded-full bg-primary" />}
          <p className="text-sm font-medium">{notification.title}</p>
        </div>
        <p className="text-sm text-muted-foreground">{notification.body}</p>
        <p className="text-xs text-muted-foreground">
          {formatDistanceToNow(notification.created_at)} · {notification.type}
        </p>
      </div>

      {!notification.is_read && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => markAsRead.mutate(notification.id)}
          disabled={markAsRead.isPending}
        >
          Mark read
        </Button>
      )}
    </div>
  );
}
