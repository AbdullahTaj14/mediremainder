"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock3, Pill, X } from "lucide-react";
import { format } from "date-fns";
import type { ReminderOccurrence } from "@/types/medicine";

export function AlarmModal({
  occurrence,
  queueCount,
  now,
  onTaken,
  onSnooze,
  onSkip,
}: {
  occurrence: ReminderOccurrence | null;
  queueCount: number;
  now: Date;
  onTaken: () => void;
  onSnooze: () => void;
  onSkip: () => void;
}) {
  return (
    <AnimatePresence>
      {occurrence && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-surface p-8 text-center shadow-2xl"
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full"
              style={{ backgroundColor: `${occurrence.color}25` }}
            >
              <Pill className="h-10 w-10" style={{ color: occurrence.color }} />
            </motion.div>

            {queueCount > 1 && (
              <span className="mb-3 inline-block rounded-full bg-warning/15 px-3 py-1 text-xs font-medium text-warning">
                +{queueCount - 1} more waiting
              </span>
            )}

            <p className="text-sm font-medium uppercase tracking-wide text-accent">
              Time to take your medicine
            </p>
            <h2 className="mt-2 text-2xl font-bold text-text">{occurrence.medicineName}</h2>
            <p className="mt-1 text-muted">{occurrence.dosage}</p>

            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted">
              <Clock3 className="h-4 w-4" />
              <span>{format(now, "h:mm:ss a")}</span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <button
                onClick={onTaken}
                className="flex items-center justify-center gap-2 rounded-2xl bg-success px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110 active:scale-95"
              >
                <Check className="h-4 w-4" /> Taken
              </button>
              <button
                onClick={onSnooze}
                className="flex items-center justify-center gap-2 rounded-2xl bg-warning px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110 active:scale-95"
              >
                <Clock3 className="h-4 w-4" /> Snooze 5m
              </button>
              <button
                onClick={onSkip}
                className="flex items-center justify-center gap-2 rounded-2xl bg-danger px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110 active:scale-95"
              >
                <X className="h-4 w-4" /> Skip
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
