"use client";

import { DAY_LABELS, DAY_ORDER } from "@/lib/constants";
import type { DayOfWeek } from "@/types/medicine";

export function DaysEditor({
  value,
  onChange,
}: {
  value: DayOfWeek[];
  onChange: (days: DayOfWeek[]) => void;
}) {
  const toggle = (day: DayOfWeek) => {
    if (value.includes(day)) onChange(value.filter((d) => d !== day));
    else onChange([...value, day].sort());
  };

  return (
    <div className="flex flex-wrap gap-2">
      {DAY_ORDER.map((day) => {
        const active = value.includes(day);
        return (
          <button
            key={day}
            type="button"
            onClick={() => toggle(day)}
            className={`h-9 w-11 rounded-xl text-xs font-semibold transition ${
              active
                ? "bg-primary text-white"
                : "bg-white/5 text-muted hover:bg-white/10 hover:text-text"
            }`}
          >
            {DAY_LABELS[day]}
          </button>
        );
      })}
    </div>
  );
}
