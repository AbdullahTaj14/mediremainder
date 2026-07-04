"use client";

import { CalendarCheck, CheckCircle2, Clock3, XCircle } from "lucide-react";
import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { getTodayStats } from "@/lib/selectors";
import { formatTimeLabel } from "@/lib/date";
import { format } from "date-fns";
import { StatCard } from "@/components/dashboard/StatCard";

export function StatisticsCards() {
  const { occurrences, settings } = useMedicineStore();
  const stats = getTodayStats(occurrences);

  const nextLabel = stats.next
    ? formatTimeLabel(format(new Date(stats.next.scheduledAt), "HH:mm"), settings.timeFormat)
    : "—";

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        index={0}
        label="Medicines Today"
        value={String(stats.total)}
        icon={CalendarCheck}
        gradient="bg-gradient-to-br from-primary to-blue-700"
      />
      <StatCard
        index={1}
        label="Next Reminder"
        value={nextLabel}
        icon={Clock3}
        gradient="bg-gradient-to-br from-accent to-sky-600"
      />
      <StatCard
        index={2}
        label="Completed Today"
        value={String(stats.completed)}
        icon={CheckCircle2}
        gradient="bg-gradient-to-br from-success to-emerald-700"
      />
      <StatCard
        index={3}
        label="Missed Today"
        value={String(stats.missed)}
        icon={XCircle}
        gradient="bg-gradient-to-br from-danger to-rose-700"
      />
    </div>
  );
}
