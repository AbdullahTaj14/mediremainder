"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { MedicineForm } from "@/components/medicine/MedicineForm";
import type { MedicineFormValues } from "@/lib/validation/medicine-schema";

export function MedicineModal({
  open,
  title,
  defaultValues,
  submitLabel,
  onClose,
  onSubmit,
}: {
  open: boolean;
  title: string;
  defaultValues?: MedicineFormValues;
  submitLabel: string;
  onClose: () => void;
  onSubmit: (values: MedicineFormValues) => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-background/80 p-4 py-10 backdrop-blur-sm sm:items-center"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-white/10 bg-surface p-6 shadow-2xl sm:p-7"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text">{title}</h2>
              <button
                onClick={onClose}
                aria-label="Close"
                className="rounded-lg p-1.5 text-muted transition hover:bg-white/5 hover:text-text"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <MedicineForm
              defaultValues={defaultValues}
              onSubmit={onSubmit}
              onCancel={onClose}
              submitLabel={submitLabel}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
