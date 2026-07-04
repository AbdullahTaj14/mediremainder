export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const ALL_DAYS: DayOfWeek[] = [0, 1, 2, 3, 4, 5, 6];

export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  category: string;
  color: string;
  notes?: string;
  times: string[];
  days: DayOfWeek[];
  alarmSound: string;
  active: boolean;
  createdAt: string;
}

export type MedicineInput = Omit<Medicine, "id" | "createdAt">;

export type ReminderOccurrenceStatus =
  | "upcoming"
  | "due"
  | "taken"
  | "missed"
  | "skipped"
  | "snoozed";

export interface ReminderOccurrence {
  key: string;
  medicineId: string;
  medicineName: string;
  dosage: string;
  color: string;
  alarmSound: string;
  scheduledAt: string;
  status: ReminderOccurrenceStatus;
}

export interface SnoozeRecord {
  id: string;
  medicineId: string;
  medicineName: string;
  dosage: string;
  color: string;
  alarmSound: string;
  originalScheduledAt: string;
  fireAt: string;
}
