export type ReminderStatus = "taken" | "missed" | "skipped" | "snoozed";

export interface HistoryEntry {
  id: string;
  medicineId: string;
  medicineName: string;
  dosage: string;
  color: string;
  scheduledAt: string;
  status: ReminderStatus;
  actedAt: string;
}
