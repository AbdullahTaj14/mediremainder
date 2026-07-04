import type { ReminderOccurrence } from "@/types/medicine";

export interface TodayStats {
  total: number;
  completed: number;
  missed: number;
  next: ReminderOccurrence | null;
}

export function getTodayStats(occurrences: ReminderOccurrence[]): TodayStats {
  const sorted = [...occurrences].sort(
    (a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
  );
  const next =
    sorted.find((o) => o.status === "due") ??
    sorted.find((o) => o.status === "upcoming") ??
    null;

  return {
    total: occurrences.length,
    completed: occurrences.filter((o) => o.status === "taken").length,
    missed: occurrences.filter((o) => o.status === "missed").length,
    next,
  };
}
