"use client";

import { motion } from "framer-motion";
import { format } from "date-fns";
import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { formatTimeLabel } from "@/lib/date";
import type { ReminderOccurrenceStatus } from "@/types/medicine";

const STATUS_STYLES: Record<ReminderOccurrenceStatus, { label: string; className: string }> = {
  upcoming: { label: "Upcoming", className: "bg-white/10 text-muted" },
  due: { label: "Due now", className: "bg-warning/15 text-warning" },
  taken: { label: "Taken", className: "bg-success/15 text-success" },
  missed: { label: "Missed", className: "bg-danger/15 text-danger" },
  skipped: { label: "Skipped", className: "bg-muted/20 text-muted" },
  snoozed: { label: "Snoozed", className: "bg-accent/15 text-accent" },
};

export function Timeline() {
  const { occurrences, settings, isHydrated } = useMedicineStore();
  const sorted = [...occurrences].sort(
    (a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
  );

  return (
    <div className="rounded-3xl border border-white/5 bg-surface/60 p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-text">Today&apos;s Timeline</h2>
      <div className="mt-4 flex flex-col gap-2">
        {!isHydrated && <p className="text-sm text-muted">Loading schedule…</p>}
        {isHydrated && sorted.length === 0 && (
          <p className="text-sm text-muted">
            No medicines scheduled for today. Add one from the Medicines page.
          </p>
        )}
        {sorted.map((occurrence, index) => {
          const status = STATUS_STYLES[occurrence.status];
          return (
            <motion.div
              key={occurrence.key}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-3"
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: occurrence.color }}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-text">
                  {occurrence.medicineName}
                  <span className="ml-2 text-xs font-normal text-muted">
                    {occurrence.dosage}
                  </span>
                </p>
                <p className="text-xs text-muted">
                  {formatTimeLabel(format(new Date(occurrence.scheduledAt), "HH:mm"), settings.timeFormat)}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${status.className}`}
              >
                {status.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
