"use client";

import { Check } from "lucide-react";
import { MEDICINE_COLORS } from "@/lib/constants";

export function ColorPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (color: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {MEDICINE_COLORS.map((color) => (
        <button
          key={color}
          type="button"
          onClick={() => onChange(color)}
          aria-label={`Select color ${color}`}
          className="flex h-8 w-8 items-center justify-center rounded-full transition"
          style={{
            backgroundColor: color,
            boxShadow:
              value === color ? `0 0 0 2px var(--color-surface), 0 0 0 4px ${color}` : undefined,
          }}
        >
          {value === color && <Check className="h-4 w-4 text-white" />}
        </button>
      ))}
    </div>
  );
}
