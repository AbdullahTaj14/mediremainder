"use client";

import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import {
  DEFAULT_SETTINGS,
  EMPTY_HISTORY,
  EMPTY_MEDICINES,
  EMPTY_SNOOZES,
} from "@/lib/constants";
import { generateId } from "@/lib/id";
import { computeReminderState } from "@/lib/reminder-engine";
import { STORAGE_KEYS } from "@/lib/storage";
import { useTicker } from "@/hooks/useTicker";
import { usePersistentState } from "@/hooks/usePersistentState";
import type { HistoryEntry } from "@/types/history";
import type {
  Medicine,
  MedicineInput,
  ReminderOccurrence,
  SnoozeRecord,
} from "@/types/medicine";
import type { AppSettings } from "@/types/settings";

interface MedicineContextValue {
  now: Date;
  isHydrated: boolean;
  medicines: Medicine[];
  history: HistoryEntry[];
  settings: AppSettings;
  occurrences: ReminderOccurrence[];
  due: ReminderOccurrence[];
  addMedicine: (input: MedicineInput) => void;
  updateMedicine: (id: string, input: MedicineInput) => void;
  deleteMedicine: (id: string) => void;
  duplicateMedicine: (id: string) => void;
  toggleMedicineActive: (id: string) => void;
  updateSettings: (partial: Partial<AppSettings>) => void;
  markTaken: (occurrence: ReminderOccurrence) => void;
  markSkipped: (occurrence: ReminderOccurrence) => void;
  snoozeReminder: (occurrence: ReminderOccurrence) => void;
}

const MedicineContext = createContext<MedicineContextValue | null>(null);

function extractSnoozeId(key: string): string | null {
  return key.startsWith("snooze|") ? key.slice("snooze|".length) : null;
}

export function MedicineProvider({ children }: { children: ReactNode }) {
  const now = useTicker(1000);
  const [medicines, setMedicines] = usePersistentState<Medicine[]>(
    STORAGE_KEYS.medicines,
    EMPTY_MEDICINES
  );
  const [history, setHistory] = usePersistentState<HistoryEntry[]>(
    STORAGE_KEYS.history,
    EMPTY_HISTORY
  );
  const [snoozes, setSnoozes] = usePersistentState<SnoozeRecord[]>(
    STORAGE_KEYS.snoozes,
    EMPTY_SNOOZES
  );
  const [settings, setSettings] = usePersistentState<AppSettings>(
    STORAGE_KEYS.settings,
    DEFAULT_SETTINGS
  );

  useEffect(() => {
    document.documentElement.classList.toggle("light", settings.theme === "light");
  }, [settings.theme]);

  useEffect(() => {
    if (settings.timezone === "UTC") {
      setSettings((prev) => ({
        ...prev,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      }));
    }
    // Only ever auto-detect once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const engine = useMemo(
    () => computeReminderState(medicines, history, snoozes, now),
    [medicines, history, snoozes, now]
  );

  useEffect(() => {
    if (engine.newlyMissed.length === 0) return;
    startTransition(() => {
      setHistory((prev) => [...prev, ...engine.newlyMissed]);
      if (engine.expiredSnoozeIds.length > 0) {
        setSnoozes((prev) => prev.filter((s) => !engine.expiredSnoozeIds.includes(s.id)));
      }
    });
  }, [engine.newlyMissed, engine.expiredSnoozeIds, setHistory, setSnoozes]);

  const addMedicine = useCallback(
    (input: MedicineInput) => {
      const medicine: Medicine = {
        ...input,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      setMedicines((prev) => [...prev, medicine]);
      toast.success("Medicine added successfully.");
    },
    [setMedicines]
  );

  const updateMedicine = useCallback(
    (id: string, input: MedicineInput) => {
      setMedicines((prev) =>
        prev.map((medicine) => (medicine.id === id ? { ...medicine, ...input } : medicine))
      );
      toast.success("Reminder updated successfully.");
    },
    [setMedicines]
  );

  const deleteMedicine = useCallback(
    (id: string) => {
      setMedicines((prev) => prev.filter((medicine) => medicine.id !== id));
      toast.success("Medicine deleted.");
    },
    [setMedicines]
  );

  const duplicateMedicine = useCallback(
    (id: string) => {
      setMedicines((prev) => {
        const source = prev.find((medicine) => medicine.id === id);
        if (!source) return prev;
        const copy: Medicine = {
          ...source,
          id: generateId(),
          name: `${source.name} (Copy)`,
          createdAt: new Date().toISOString(),
        };
        return [...prev, copy];
      });
      toast.success("Medicine duplicated.");
    },
    [setMedicines]
  );

  const toggleMedicineActive = useCallback(
    (id: string) => {
      setMedicines((prev) =>
        prev.map((medicine) =>
          medicine.id === id ? { ...medicine, active: !medicine.active } : medicine
        )
      );
    },
    [setMedicines]
  );

  const updateSettings = useCallback(
    (partial: Partial<AppSettings>) => {
      setSettings((prev) => ({ ...prev, ...partial }));
    },
    [setSettings]
  );

  const markTaken = useCallback(
    (occurrence: ReminderOccurrence) => {
      const snoozeId = extractSnoozeId(occurrence.key);
      setHistory((prev) => [
        ...prev,
        {
          id: `${occurrence.medicineId}-${occurrence.scheduledAt}`,
          medicineId: occurrence.medicineId,
          medicineName: occurrence.medicineName,
          dosage: occurrence.dosage,
          color: occurrence.color,
          scheduledAt: occurrence.scheduledAt,
          status: "taken",
          actedAt: new Date().toISOString(),
        },
      ]);
      if (snoozeId) setSnoozes((prev) => prev.filter((s) => s.id !== snoozeId));
      toast.success("Reminder marked as taken.");
    },
    [setHistory, setSnoozes]
  );

  const markSkipped = useCallback(
    (occurrence: ReminderOccurrence) => {
      const snoozeId = extractSnoozeId(occurrence.key);
      setHistory((prev) => [
        ...prev,
        {
          id: `${occurrence.medicineId}-${occurrence.scheduledAt}`,
          medicineId: occurrence.medicineId,
          medicineName: occurrence.medicineName,
          dosage: occurrence.dosage,
          color: occurrence.color,
          scheduledAt: occurrence.scheduledAt,
          status: "skipped",
          actedAt: new Date().toISOString(),
        },
      ]);
      if (snoozeId) setSnoozes((prev) => prev.filter((s) => s.id !== snoozeId));
      toast("Reminder skipped.");
    },
    [setHistory, setSnoozes]
  );

  const snoozeReminder = useCallback(
    (occurrence: ReminderOccurrence) => {
      const snoozeId = extractSnoozeId(occurrence.key);
      setHistory((prev) => [
        ...prev,
        {
          id: `${occurrence.medicineId}-${occurrence.scheduledAt}`,
          medicineId: occurrence.medicineId,
          medicineName: occurrence.medicineName,
          dosage: occurrence.dosage,
          color: occurrence.color,
          scheduledAt: occurrence.scheduledAt,
          status: "snoozed",
          actedAt: new Date().toISOString(),
        },
      ]);
      setSnoozes((prev) => [
        ...(snoozeId ? prev.filter((s) => s.id !== snoozeId) : prev),
        {
          id: generateId(),
          medicineId: occurrence.medicineId,
          medicineName: occurrence.medicineName,
          dosage: occurrence.dosage,
          color: occurrence.color,
          alarmSound: occurrence.alarmSound,
          originalScheduledAt: occurrence.scheduledAt,
          fireAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
        },
      ]);
      toast("Reminder snoozed for 5 minutes.");
    },
    [setHistory, setSnoozes]
  );

  const value: MedicineContextValue = {
    now,
    isHydrated: true,
    medicines,
    history,
    settings,
    occurrences: engine.occurrences,
    due: engine.due,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    duplicateMedicine,
    toggleMedicineActive,
    updateSettings,
    markTaken,
    markSkipped,
    snoozeReminder,
  };

  return <MedicineContext.Provider value={value}>{children}</MedicineContext.Provider>;
}

export function useMedicineStore(): MedicineContextValue {
  const ctx = useContext(MedicineContext);
  if (!ctx) throw new Error("useMedicineStore must be used within a MedicineProvider");
  return ctx;
}
