"use client";

import { AnimatePresence, motion } from "framer-motion";
import { format } from "date-fns";
import { useMedicineStore } from "@/components/providers/MedicineProvider";

export function ClockWidget({ compact = false }: { compact?: boolean }) {
  const { now, settings } = useMedicineStore();
  const use24 = settings.timeFormat === "24";

  const mainTime = format(now, use24 ? "HH:mm" : "h:mm");
  const seconds = format(now, "ss");
  const meridiem = use24 ? "" : format(now, "a");
  const dateLabel = format(now, "EEEE, MMM d");

  return (
    <div
      className={`flex flex-col items-end rounded-2xl border border-white/5 bg-surface/70 px-4 py-2 text-right ${
        compact ? "" : "min-w-[190px]"
      }`}
    >
      <div className="flex items-baseline gap-1 font-mono tabular-nums">
        <span className="text-xl font-semibold text-text">{mainTime}</span>
        <span className="text-lg font-semibold text-accent">:</span>
        <span className="relative inline-block h-6 w-[1.3em] overflow-hidden align-middle text-lg font-semibold text-accent">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={seconds}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 flex items-center justify-start"
            >
              {seconds}
            </motion.span>
          </AnimatePresence>
        </span>
        {meridiem && <span className="ml-1 text-xs font-medium text-muted">{meridiem}</span>}
      </div>
      <span className="text-xs text-muted">{dateLabel}</span>
    </div>
  );
}
