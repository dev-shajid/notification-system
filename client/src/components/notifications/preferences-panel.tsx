"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { usePreferences, useUpdatePreferences } from "@/hooks/use-notifications";
import { toast } from "sonner";

const CHANNELS: { key: "email_enabled" | "in_app_enabled" | "socket_enabled"; label: string; description: string }[] = [
  { key: "email_enabled", label: "Email", description: "Receive notifications via email" },
  { key: "in_app_enabled", label: "In-app", description: "Show notifications in your notification list" },
  { key: "socket_enabled", label: "Real-time", description: "Get instant pop-up alerts while online" },
];

export function PreferencesPanel() {
  const { data, isLoading } = usePreferences();
  const updatePreferences = useUpdatePreferences();

  function handleToggle(key: string, value: boolean) {
    updatePreferences.mutate(
      { [key]: value },
      {
        onError: () => toast.error("Failed to update preference"),
      }
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification Preferences</CardTitle>
        <CardDescription>Choose how you want to be notified</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading && <p className="text-sm text-muted-foreground">Loading preferences...</p>}

        {data &&
          CHANNELS.map((channel, idx) => (
            <div key={channel.key}>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor={channel.key}>{channel.label}</Label>
                  <p className="text-sm text-muted-foreground">{channel.description}</p>
                </div>
                <Switch
                  id={channel.key}
                  checked={data[channel.key]}
                  onCheckedChange={(checked) => handleToggle(channel.key, checked)}
                  disabled={updatePreferences.isPending}
                />
              </div>
              {idx < CHANNELS.length - 1 && <Separator className="mt-4" />}
            </div>
          ))}
      </CardContent>
    </Card>
  );
}
