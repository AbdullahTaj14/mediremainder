"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export interface BarDatum {
  label: string;
  value: number;
  color?: string;
}

export function BarChart({
  data,
  barColor = "var(--color-accent)",
  valueSuffix = "",
  emptyLabel = "No data yet.",
}: {
  data: BarDatum[];
  barColor?: string;
  valueSuffix?: string;
  emptyLabel?: string;
}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const maxValue = Math.max(1, ...data.map((d) => d.value));
  const hasData = data.some((d) => d.value > 0);

  if (!hasData) {
    return <p className="py-8 text-center text-sm text-muted">{emptyLabel}</p>;
  }

  return (
    <div className="flex h-48 items-end justify-between gap-2 sm:gap-3">
      {data.map((datum, index) => {
        const heightPct = Math.max(2, (datum.value / maxValue) * 100);
        return (
          <div
            key={datum.label}
            className="relative flex h-full flex-1 flex-col items-center justify-end gap-2"
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered((prev) => (prev === index ? null : prev))}
          >
            {hovered === index && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-2 -translate-y-full rounded-lg bg-background px-2 py-1 text-xs font-semibold text-text shadow-lg ring-1 ring-white/10"
              >
                {datum.value}
                {valueSuffix}
              </motion.div>
            )}
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${heightPct}%` }}
              transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.05 }}
              className="w-full max-w-9 rounded-t-lg"
              style={{ backgroundColor: datum.color ?? barColor }}
            />
            <span className="w-full truncate text-center text-[11px] text-muted">
              {datum.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
