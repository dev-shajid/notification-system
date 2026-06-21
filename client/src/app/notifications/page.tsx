"use client";

import { Navbar } from "@/components/layout/navbar";
import { NotificationList } from "@/components/notifications/notification-list";
import { TriggerPanel } from "@/components/notifications/trigger-panel";
import { useRequireAuth } from "@/hooks/use-require-auth";

export default function NotificationsPage() {
  const { user, isLoading } = useRequireAuth();

  if (isLoading || !user) return null;

  return (
    <>
      <Navbar />
      <main className="container mx-auto max-w-2xl py-8">
        <div className="space-y-6">
          <TriggerPanel />
          <NotificationList />
        </div>
      </main>
    </>
  );
}
