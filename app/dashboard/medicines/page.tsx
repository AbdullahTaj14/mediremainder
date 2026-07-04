"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { MedicineCard } from "@/components/medicine/MedicineCard";
import { MedicineModal } from "@/components/medicine/MedicineModal";
import type { MedicineFormValues } from "@/lib/validation/medicine-schema";
import type { Medicine } from "@/types/medicine";

export default function MedicinesPage() {
  const { medicines, addMedicine, updateMedicine, isHydrated } = useMedicineStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Medicine | null>(null);

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (medicine: Medicine) => {
    setEditing(medicine);
    setModalOpen(true);
  };

  const handleSubmit = (values: MedicineFormValues) => {
    if (editing) updateMedicine(editing.id, values);
    else addMedicine(values);
    setModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Medicines</h1>
          <p className="mt-1 text-sm text-muted">Manage your medicines and reminder schedules.</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={openAdd}
          className="flex shrink-0 items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" /> Add Medicine
        </motion.button>
      </div>

      {isHydrated && medicines.length === 0 && (
        <div className="rounded-3xl border border-dashed border-white/10 bg-surface/40 p-12 text-center">
          <p className="text-sm text-muted">
            You haven&apos;t added any medicines yet. Add your first one to start getting reminders.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence>
          {medicines.map((medicine, index) => (
            <MedicineCard
              key={medicine.id}
              medicine={medicine}
              index={index}
              onEdit={() => openEdit(medicine)}
            />
          ))}
        </AnimatePresence>
      </div>

      <MedicineModal
        open={modalOpen}
        title={editing ? "Edit Medicine" : "Add Medicine"}
        submitLabel={editing ? "Save Changes" : "Add Medicine"}
        defaultValues={editing ?? undefined}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
