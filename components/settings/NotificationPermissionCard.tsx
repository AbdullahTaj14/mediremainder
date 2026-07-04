"use client";

import { toast } from "sonner";
import { Bell, BellOff, BellRing } from "lucide-react";
import { useNotifications } from "@/hooks/useNotifications";
import { useMedicineStore } from "@/components/providers/MedicineProvider";

export function NotificationPermissionCard() {
  const { permission, requestPermission } = useNotifications();
  const { updateSettings } = useMedicineStore();

  const handleRequest = async () => {
    const result = await requestPermission();
    if (result === "granted") {
      updateSettings({ notificationsEnabled: true });
      toast.success("Notifications enabled.");
    } else if (result === "denied") {
      updateSettings({ notificationsEnabled: false });
      toast.error("Notifications were blocked in your browser settings.");
    }
  };

  if (permission === "unsupported") {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3">
        <BellOff className="h-4 w-4 shrink-0 text-muted" />
        <p className="text-xs text-muted">
          Browser notifications aren&apos;t supported in this environment.
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 px-4 py-3">
      <div className="flex items-center gap-3">
        {permission === "granted" ? (
          <BellRing className="h-4 w-4 shrink-0 text-success" />
        ) : (
          <Bell className="h-4 w-4 shrink-0 text-muted" />
        )}
        <div>
          <p className="text-sm font-medium text-text">Browser notifications</p>
          <p className="text-xs text-muted">
            {permission === "granted"
              ? "Enabled — you'll get alerts even in another tab."
              : permission === "denied"
                ? "Blocked. Enable notifications for this site in your browser settings."
                : "Get notified the moment a reminder fires."}
          </p>
        </div>
      </div>
      {permission !== "granted" && permission !== "denied" && (
        <button
          onClick={handleRequest}
          className="shrink-0 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-primary-hover"
        >
          Enable
        </button>
      )}
    </div>
  );
}
