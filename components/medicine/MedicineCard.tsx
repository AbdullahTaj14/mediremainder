"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Pause, Pencil, Play, Trash2 } from "lucide-react";
import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { formatTimeLabel } from "@/lib/date";
import { DAY_LABELS } from "@/lib/constants";
import { ConfirmDialog } from "@/components/medicine/ConfirmDialog";
import type { Medicine } from "@/types/medicine";

export function MedicineCard({
  medicine,
  index,
  onEdit,
}: {
  medicine: Medicine;
  index: number;
  onEdit: () => void;
}) {
  const { settings, toggleMedicineActive, duplicateMedicine, deleteMedicine } = useMedicineStore();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const daysLabel =
    medicine.days.length === 7
      ? "Daily"
      : medicine.days.map((d) => DAY_LABELS[d]).join(", ");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ scale: 1.015 }}
      className={`rounded-3xl border border-white/5 bg-surface/60 p-5 shadow-lg transition ${
        !medicine.active ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: medicine.color }}
          />
          <div>
            <h3 className="text-base font-semibold text-text">{medicine.name}</h3>
            <p className="text-xs text-muted">
              {medicine.dosage} · {medicine.category}
            </p>
          </div>
        </div>
        {!medicine.active && (
          <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-muted">
            Paused
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {medicine.times.map((time) => (
          <span
            key={time}
            className="rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium text-text"
          >
            {formatTimeLabel(time, settings.timeFormat)}
          </span>
        ))}
      </div>

      <p className="mt-3 text-xs text-muted">{daysLabel}</p>

      {medicine.notes && (
        <p className="mt-2 line-clamp-2 text-xs text-muted/80">{medicine.notes}</p>
      )}

      <div className="mt-5 flex items-center justify-end gap-1 border-t border-white/5 pt-4">
        <button
          onClick={() => toggleMedicineActive(medicine.id)}
          aria-label={medicine.active ? "Pause reminders" : "Resume reminders"}
          className="rounded-lg p-2 text-muted transition hover:bg-white/5 hover:text-text"
        >
          {medicine.active ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <button
          onClick={() => duplicateMedicine(medicine.id)}
          aria-label="Duplicate medicine"
          className="rounded-lg p-2 text-muted transition hover:bg-white/5 hover:text-text"
        >
          <Copy className="h-4 w-4" />
        </button>
        <button
          onClick={onEdit}
          aria-label="Edit medicine"
          className="rounded-lg p-2 text-muted transition hover:bg-white/5 hover:text-text"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={() => setConfirmOpen(true)}
          aria-label="Delete medicine"
          className="rounded-lg p-2 text-muted transition hover:bg-danger/15 hover:text-danger"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title={`Delete ${medicine.name}?`}
        description="This will remove the medicine and stop all of its reminders. This can't be undone."
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          deleteMedicine(medicine.id);
          setConfirmOpen(false);
        }}
      />
    </motion.div>
  );
}
