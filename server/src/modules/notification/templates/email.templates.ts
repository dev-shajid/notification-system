import { NotificationEvent } from "../../../types";

export function renderEmailTemplate(event: NotificationEvent): string {
  return `
    <div style="font-family: sans-serif; max-width: 480px; margin: auto;">
      <h2>${event.title}</h2>
      <p>${event.body}</p>
      <hr/>
      <p style="font-size: 12px; color: #888;">Notification type: ${event.type}</p>
    </div>
  `;
}
