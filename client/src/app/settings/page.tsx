"use client";

import { Navbar } from "@/components/layout/navbar";
import { PreferencesPanel } from "@/components/notifications/preferences-panel";
import { useRequireAuth } from "@/hooks/use-require-auth";

export default function SettingsPage() {
  const { user, isLoading } = useRequireAuth();

  if (isLoading || !user) return null;

  return (
    <>
      <Navbar />
      <main className="container mx-auto max-w-2xl py-8">
        <PreferencesPanel />
      </main>
    </>
  );
}
