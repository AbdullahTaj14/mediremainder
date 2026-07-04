"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Volume2 } from "lucide-react";
import { medicineSchema, type MedicineFormValues } from "@/lib/validation/medicine-schema";
import { ALARM_SOUNDS, MEDICINE_CATEGORIES } from "@/lib/constants";
import { ColorPicker } from "@/components/medicine/ColorPicker";
import { DaysEditor } from "@/components/medicine/DaysEditor";
import { TimesEditor } from "@/components/medicine/TimesEditor";
import { previewAlarmSound } from "@/lib/alarm-audio";
import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { Select } from "@/components/ui/Select";

const CATEGORY_OPTIONS = MEDICINE_CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));

const ALARM_SOUND_OPTIONS = ALARM_SOUNDS.map((sound) => ({
  value: sound.id,
  label: sound.name,
}));

const DEFAULT_VALUES: MedicineFormValues = {
  name: "",
  dosage: "",
  category: MEDICINE_CATEGORIES[0],
  color: "#2563eb",
  notes: "",
  times: ["08:00"],
  days: [0, 1, 2, 3, 4, 5, 6],
  alarmSound: "default",
  active: true,
};

export function MedicineForm({
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel,
}: {
  defaultValues?: MedicineFormValues;
  onSubmit: (values: MedicineFormValues) => void;
  onCancel: () => void;
  submitLabel: string;
}) {
  const { settings } = useMedicineStore();
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<MedicineFormValues>({
    resolver: zodResolver(medicineSchema),
    defaultValues: defaultValues ?? DEFAULT_VALUES,
  });

  const alarmSound = watch("alarmSound");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-muted">Name</label>
          <input
            {...register("name")}
            placeholder="e.g. Vitamin C"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-text outline-none focus:border-primary"
          />
          {errors.name && <p className="mt-1 text-xs text-danger">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-muted">Dosage</label>
          <input
            {...register("dosage")}
            placeholder="e.g. 500mg"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-text outline-none focus:border-primary"
          />
          {errors.dosage && <p className="mt-1 text-xs text-danger">{errors.dosage.message}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-muted">Category</label>
        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <Select
              className="w-full"
              value={field.value}
              onChange={field.onChange}
              options={CATEGORY_OPTIONS}
            />
          )}
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-muted">Color</label>
        <Controller
          control={control}
          name="color"
          render={({ field }) => <ColorPicker value={field.value} onChange={field.onChange} />}
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-muted">Reminder times</label>
        <Controller
          control={control}
          name="times"
          render={({ field }) => <TimesEditor value={field.value} onChange={field.onChange} />}
        />
        {errors.times && <p className="mt-1 text-xs text-danger">{errors.times.message}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-muted">Days of week</label>
        <Controller
          control={control}
          name="days"
          render={({ field }) => <DaysEditor value={field.value} onChange={field.onChange} />}
        />
        {errors.days && <p className="mt-1 text-xs text-danger">{errors.days.message}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-muted">Alarm sound</label>
        <div className="flex items-center gap-2">
          <Controller
            control={control}
            name="alarmSound"
            render={({ field }) => (
              <Select
                className="w-full"
                value={field.value}
                onChange={field.onChange}
                options={ALARM_SOUND_OPTIONS}
              />
            )}
          />
          <button
            type="button"
            onClick={() => previewAlarmSound(alarmSound, settings.alarmVolume)}
            aria-label="Preview alarm sound"
            className="shrink-0 rounded-xl border border-white/10 p-2.5 text-muted transition hover:border-accent/40 hover:text-accent"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-muted">Notes</label>
        <textarea
          {...register("notes")}
          rows={2}
          placeholder="Optional notes"
          className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-text outline-none focus:border-primary"
        />
      </div>

      <Controller
        control={control}
        name="active"
        render={({ field }) => (
          <label className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3">
            <span className="text-sm font-medium text-text">Active reminders</span>
            <button
              type="button"
              onClick={() => field.onChange(!field.value)}
              className={`relative h-6 w-11 shrink-0 rounded-full ring-1 ring-inset ring-white/10 transition-colors duration-200 ${
                field.value ? "bg-primary" : "bg-slate-600"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                  field.value ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </label>
        )}
      />

      <div className="mt-2 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl px-4 py-2.5 text-sm font-medium text-muted transition hover:bg-white/5 hover:text-text"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-hover active:scale-95"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
