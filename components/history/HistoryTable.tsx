"use client";

import { motion } from "framer-motion";
import { format } from "date-fns";
import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { formatTimeLabel } from "@/lib/date";
import type { HistoryEntry, ReminderStatus } from "@/types/history";

const STATUS_STYLES: Record<ReminderStatus, string> = {
  taken: "bg-success/15 text-success",
  missed: "bg-danger/15 text-danger",
  skipped: "bg-muted/20 text-muted",
  snoozed: "bg-accent/15 text-accent",
};

export function HistoryTable({ entries }: { entries: HistoryEntry[] }) {
  const { settings } = useMedicineStore();

  if (entries.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-white/10 bg-surface/40 p-12 text-center">
        <p className="text-sm text-muted">No history entries match your filters yet.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/5 bg-surface/60">
      <div className="hidden grid-cols-[1.5fr_1fr_1fr_1fr] gap-4 border-b border-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-muted sm:grid">
        <span>Medicine</span>
        <span>Scheduled</span>
        <span>Status</span>
        <span>Recorded</span>
      </div>
      <div className="divide-y divide-white/5">
        {entries.map((entry, index) => (
          <motion.div
            key={entry.id + entry.actedAt}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: Math.min(index * 0.02, 0.4) }}
            className="grid grid-cols-2 gap-3 px-5 py-4 sm:grid-cols-[1.5fr_1fr_1fr_1fr] sm:items-center sm:gap-4"
          >
            <div className="col-span-2 flex items-center gap-2.5 sm:col-span-1">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-text">{entry.medicineName}</p>
                <p className="text-xs text-muted">{entry.dosage}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted sm:hidden">Scheduled</p>
              <p className="text-sm text-text">
                {format(new Date(entry.scheduledAt), "MMM d")} ·{" "}
                {formatTimeLabel(format(new Date(entry.scheduledAt), "HH:mm"), settings.timeFormat)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted sm:hidden">Status</p>
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-medium capitalize ${STATUS_STYLES[entry.status]}`}
              >
                {entry.status}
              </span>
            </div>
            <div>
              <p className="text-xs text-muted sm:hidden">Recorded</p>
              <p className="text-sm text-muted">
                {format(new Date(entry.actedAt), "MMM d, h:mm a")}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
