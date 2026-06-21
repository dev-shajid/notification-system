"use client";

import { FormEvent, useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { useTriggerNotification } from "@/hooks/use-notifications";
import { NotificationChannel } from "@/types";
import { toast } from "sonner";

interface ChannelToggle {
    email: boolean;
    in_app: boolean;
    socket: boolean;
}

export function TriggerPanel() {
    const trigger = useTriggerNotification();
    const [type, setType] = useState("manual.test");
    const [title, setTitle] = useState("Manual test notification");
    const [body, setBody] = useState("This notification was triggered from the client test panel.");
    const [channels, setChannels] = useState<ChannelToggle>({
        email: false,
        in_app: true,
        socket: true,
    });

    const selectedChannels = useMemo(() => {
        const out: NotificationChannel[] = [];
        if (channels.email) out.push("email");
        if (channels.in_app) out.push("in_app");
        if (channels.socket) out.push("socket");
        return out;
    }, [channels]);

    function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!type.trim() || !title.trim() || !body.trim()) {
            toast.error("Type, title and body are required");
            return;
        }

        trigger.mutate(
            {
                type: type.trim(),
                title: title.trim(),
                body: body.trim(),
                channels: selectedChannels.length > 0 ? selectedChannels : undefined,
            },
            {
                onSuccess: (result) => {
                    // toast.success("Notification queued", {
                    //     description: `Event ${result.eventId.slice(0, 8)}... (${result.status})`,
                    // });
                },
                onError: () => {
                    toast.error("Failed to queue notification");
                },
            }
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Trigger Test Notification</CardTitle>
                <CardDescription>Send a notification to your own user for end-to-end testing.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="trigger-type">Type</Label>
                        <Input
                            id="trigger-type"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            placeholder="order.placed"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="trigger-title">Title</Label>
                        <Input
                            id="trigger-title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Order received"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="trigger-body">Body</Label>
                        <Input
                            id="trigger-body"
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            placeholder="We received your order and are processing it."
                        />
                    </div>

                    <div className="space-y-3 rounded-md border p-3">
                        <p className="text-sm font-medium">Channels</p>

                        <div className="flex items-center justify-between">
                            <Label htmlFor="channel-email">Email</Label>
                            <Switch
                                id="channel-email"
                                checked={channels.email}
                                onCheckedChange={(checked) => setChannels((prev) => ({ ...prev, email: checked }))}
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <Label htmlFor="channel-in-app">In-app (DB)</Label>
                            <Switch
                                id="channel-in-app"
                                checked={channels.in_app}
                                onCheckedChange={(checked) => setChannels((prev) => ({ ...prev, in_app: checked }))}
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <Label htmlFor="channel-socket">Real-time popup</Label>
                            <Switch
                                id="channel-socket"
                                checked={channels.socket}
                                onCheckedChange={(checked) => setChannels((prev) => ({ ...prev, socket: checked }))}
                            />
                        </div>
                    </div>

                    <Button type="submit" disabled={trigger.isPending}>
                        {trigger.isPending ? "Queuing..." : "Send Test Notification"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
