"use client";

import { Plus, Trash2 } from "lucide-react";
import { sortTimes } from "@/lib/date";
import { TimeInput } from "@/components/medicine/TimeInput";

export function TimesEditor({
  value,
  onChange,
}: {
  value: string[];
  onChange: (times: string[]) => void;
}) {
  const updateAt = (index: number, time: string) => {
    const next = [...value];
    next[index] = time;
    onChange(next);
  };

  const removeAt = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const add = () => {
    onChange(sortTimes([...value, "08:00"]));
  };

  return (
    <div className="flex flex-col gap-2">
      {value.map((time, index) => (
        <div key={index} className="flex items-center gap-2">
          <TimeInput value={time} onChange={(next) => updateAt(index, next)} />
          <button
            type="button"
            onClick={() => removeAt(index)}
            aria-label="Remove time"
            className="shrink-0 rounded-lg p-2 text-muted transition hover:bg-danger/15 hover:text-danger"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="mt-1 flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/15 py-2 text-sm text-muted transition hover:border-primary/40 hover:text-accent"
      >
        <Plus className="h-4 w-4" /> Add time
      </button>
    </div>
  );
}
