"use client";

import { Search } from "lucide-react";
import type { ReminderStatus } from "@/types/history";

const STATUS_OPTIONS: { label: string; value: ReminderStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Taken", value: "taken" },
  { label: "Missed", value: "missed" },
  { label: "Skipped", value: "skipped" },
  { label: "Snoozed", value: "snoozed" },
];

export function HistoryFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  status: ReminderStatus | "all";
  onStatusChange: (value: ReminderStatus | "all") => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search medicine name…"
          className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-sm text-text outline-none focus:border-primary"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => onStatusChange(option.value)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              status === option.value
                ? "bg-primary text-white"
                : "bg-white/5 text-muted hover:bg-white/10 hover:text-text"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
