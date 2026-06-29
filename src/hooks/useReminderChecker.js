import { useEffect } from "react";
import { toast } from "react-toastify";
import { loadNotifiedIds, saveNotifiedId } from "../utils/reminderStorage";
import { playNotificationSound } from "../utils/notificationSound";

// Custom hook — checks every 30 seconds whether any task reminder has fired.
// Must be called inside a React component (App.jsx).
export const useReminderChecker = (tasks) => {
  useEffect(() => {
    const checkReminders = () => {
      const notifiedIds = loadNotifiedIds(); // fresh read each time
      const now = new Date();

      tasks.forEach((task) => {
        // Skip tasks without a reminder, or already completed
        if (!task.reminderDateTime) return;
        if (task.status === "completed") return;

        // The unique key for this specific reminder.
        // If the user later changes the reminder time, the new key is different
        // and the notification will fire again — which is the correct behavior.
        const notifyKey = `${task.id}|${task.reminderDateTime}`;

        // Already shown — skip
        if (notifiedIds.has(notifyKey)) return;

        const reminderTime = new Date(task.reminderDateTime);

        // Reminder has not arrived yet — skip
        if (reminderTime > now) return;

        // Mark as notified immediately (before showing) so a re-render
        // during the async notification doesn't fire it twice.
        saveNotifiedId(notifyKey);

        // Only fire a live notification if the reminder fired within the last
        // 2 minutes. If the app was closed when it fired, we silently mark it
        // as missed instead of spamming old notifications on open.
        const secondsPast = (now - reminderTime) / 1000;
        if (secondsPast > 120) return;

        // In-app toast notification
        toast.info(`⏰ Reminder: "${task.title}"`, {
          autoClose: 8000,
          toastId: notifyKey, // prevents duplicate toasts with the same key
        });

        // Browser notification — visible even when the user is in another tab
        if (typeof Notification !== "undefined" && Notification.permission === "granted") {
          new Notification("TaskFlow Reminder", {
            body: task.title,
            icon: "/favicon.svg",
          });
        }

        // Play notification sound (respects user preference)
        playNotificationSound();
      });
    };

    // Run once immediately in case a reminder fired while the page was loading
    checkReminders();

    // Then poll every 30 seconds
    const interval = setInterval(checkReminders, 30_000);

    // Clean up the interval when the component unmounts or tasks changes
    return () => clearInterval(interval);
  }, [tasks]);
};
