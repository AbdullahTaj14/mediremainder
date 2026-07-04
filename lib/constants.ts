import type { DayOfWeek, Medicine, SnoozeRecord } from "@/types/medicine";
import type { HistoryEntry } from "@/types/history";
import type { AppSettings } from "@/types/settings";

export const MEDICINE_CATEGORIES = [
  "General",
  "Vitamin",
  "Antibiotic",
  "Painkiller",
  "Heart",
  "Diabetes",
  "Allergy",
  "Supplement",
] as const;

export const MEDICINE_COLORS = [
  "#2563eb",
  "#38bdf8",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#a855f7",
  "#ec4899",
  "#14b8a6",
] as const;

export const ALARM_SOUNDS = [
  { id: "default", name: "Default Chime" },
  { id: "classic", name: "Classic Bell" },
  { id: "soft", name: "Soft Tone" },
  { id: "emergency", name: "Emergency Pulse" },
] as const;

export const DAY_LABELS: Record<DayOfWeek, string> = {
  0: "Sun",
  1: "Mon",
  2: "Tue",
  3: "Wed",
  4: "Thu",
  5: "Fri",
  6: "Sat",
};

export const DAY_ORDER: DayOfWeek[] = [0, 1, 2, 3, 4, 5, 6];

export const REMINDER_GRACE_PERIOD_MINUTES = 30;
export const SNOOZE_DURATION_MINUTES = 5;

export const DEFAULT_SETTINGS: AppSettings = {
  theme: "dark",
  alarmVolume: 0.6,
  defaultAlarmSound: "default",
  timeFormat: "12",
  notificationsEnabled: false,
  language: "en",
  timezone: "UTC",
};

// Stable references so useSyncExternalStore snapshots never change identity
// when there's simply nothing stored yet.
export const EMPTY_MEDICINES: Medicine[] = [];
export const EMPTY_HISTORY: HistoryEntry[] = [];
export const EMPTY_SNOOZES: SnoozeRecord[] = [];
