"use client";

import { from24Hour, to24Hour, type Meridiem } from "@/lib/date";
import { Select } from "@/components/ui/Select";

const HOUR_OPTIONS = Array.from({ length: 12 }, (_, i) => {
  const hour = i + 1;
  return { value: String(hour), label: String(hour) };
});

const MINUTE_OPTIONS = Array.from({ length: 60 }, (_, i) => ({
  value: String(i),
  label: String(i).padStart(2, "0"),
}));

export function TimeInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (time: string) => void;
}) {
  const { hour12, minute, meridiem } = from24Hour(value);

  const update = (next: Partial<{ hour12: number; minute: number; meridiem: Meridiem }>) => {
    onChange(
      to24Hour(
        next.hour12 ?? hour12,
        next.minute ?? minute,
        next.meridiem ?? meridiem
      )
    );
  };

  return (
    <div className="flex w-full items-center gap-2">
      <Select
        className="w-18"
        value={String(hour12)}
        onChange={(next) => update({ hour12: Number(next) })}
        options={HOUR_OPTIONS}
      />
      <span className="text-muted">:</span>
      <Select
        className="w-18"
        value={String(minute)}
        onChange={(next) => update({ minute: Number(next) })}
        options={MINUTE_OPTIONS}
      />
      <div className="ml-1 flex items-center gap-1 rounded-xl bg-white/5 p-1">
        <button
          type="button"
          onClick={() => update({ meridiem: "AM" })}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
            meridiem === "AM" ? "bg-primary text-white" : "text-muted hover:text-text"
          }`}
        >
          AM
        </button>
        <button
          type="button"
          onClick={() => update({ meridiem: "PM" })}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
            meridiem === "PM" ? "bg-primary text-white" : "text-muted hover:text-text"
          }`}
        >
          PM
        </button>
      </div>
    </div>
  );
}
