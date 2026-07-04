"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Delete",
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-surface p-6 shadow-2xl"
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-danger/15">
              <AlertTriangle className="h-5 w-5 text-danger" />
            </div>
            <h3 className="text-base font-semibold text-text">{title}</h3>
            <p className="mt-1.5 text-sm text-muted">{description}</p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={onCancel}
                className="rounded-xl px-4 py-2 text-sm font-medium text-muted transition hover:bg-white/5 hover:text-text"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="rounded-xl bg-danger px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
