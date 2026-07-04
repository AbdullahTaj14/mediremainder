import { REMINDER_GRACE_PERIOD_MINUTES } from "@/lib/constants";
import { combineDateAndTime } from "@/lib/date";
import type { HistoryEntry } from "@/types/history";
import type { Medicine, ReminderOccurrence, SnoozeRecord } from "@/types/medicine";

function minutesBetween(a: Date, b: Date): number {
  return (a.getTime() - b.getTime()) / 60000;
}

function findHistoryEntry(
  history: HistoryEntry[],
  medicineId: string,
  scheduledAt: string
): HistoryEntry | undefined {
  return history.find(
    (entry) => entry.medicineId === medicineId && entry.scheduledAt === scheduledAt
  );
}

export interface ReminderEngineResult {
  occurrences: ReminderOccurrence[];
  due: ReminderOccurrence[];
  newlyMissed: HistoryEntry[];
  expiredSnoozeIds: string[];
}

export function computeReminderState(
  medicines: Medicine[],
  history: HistoryEntry[],
  snoozes: SnoozeRecord[],
  now: Date
): ReminderEngineResult {
  const occurrences: ReminderOccurrence[] = [];
  const newlyMissed: HistoryEntry[] = [];
  const dow = now.getDay();

  for (const medicine of medicines) {
    if (!medicine.active) continue;
    if (!medicine.days.includes(dow as never)) continue;

    for (const time of medicine.times) {
      const scheduledDate = combineDateAndTime(now, time);
      const scheduledAt = scheduledDate.toISOString();
      const existing = findHistoryEntry(history, medicine.id, scheduledAt);

      if (existing) {
        occurrences.push({
          key: `${medicine.id}|${scheduledAt}`,
          medicineId: medicine.id,
          medicineName: medicine.name,
          dosage: medicine.dosage,
          color: medicine.color,
          alarmSound: medicine.alarmSound,
          scheduledAt,
          status: existing.status,
        });
        continue;
      }

      const diff = minutesBetween(now, scheduledDate);
      if (diff < 0) {
        occurrences.push({
          key: `${medicine.id}|${scheduledAt}`,
          medicineId: medicine.id,
          medicineName: medicine.name,
          dosage: medicine.dosage,
          color: medicine.color,
          alarmSound: medicine.alarmSound,
          scheduledAt,
          status: "upcoming",
        });
      } else if (diff <= REMINDER_GRACE_PERIOD_MINUTES) {
        occurrences.push({
          key: `${medicine.id}|${scheduledAt}`,
          medicineId: medicine.id,
          medicineName: medicine.name,
          dosage: medicine.dosage,
          color: medicine.color,
          alarmSound: medicine.alarmSound,
          scheduledAt,
          status: "due",
        });
      } else {
        occurrences.push({
          key: `${medicine.id}|${scheduledAt}`,
          medicineId: medicine.id,
          medicineName: medicine.name,
          dosage: medicine.dosage,
          color: medicine.color,
          alarmSound: medicine.alarmSound,
          scheduledAt,
          status: "missed",
        });
        newlyMissed.push({
          id: `${medicine.id}-${scheduledAt}`,
          medicineId: medicine.id,
          medicineName: medicine.name,
          dosage: medicine.dosage,
          color: medicine.color,
          scheduledAt,
          status: "missed",
          actedAt: now.toISOString(),
        });
      }
    }
  }

  const expiredSnoozeIds: string[] = [];
  for (const snooze of snoozes) {
    const fireAt = new Date(snooze.fireAt);
    const diff = minutesBetween(now, fireAt);
    if (diff < 0) {
      occurrences.push({
        key: `snooze|${snooze.id}`,
        medicineId: snooze.medicineId,
        medicineName: snooze.medicineName,
        dosage: snooze.dosage,
        color: snooze.color,
        alarmSound: snooze.alarmSound,
        scheduledAt: snooze.fireAt,
        status: "upcoming",
      });
    } else if (diff <= REMINDER_GRACE_PERIOD_MINUTES) {
      occurrences.push({
        key: `snooze|${snooze.id}`,
        medicineId: snooze.medicineId,
        medicineName: snooze.medicineName,
        dosage: snooze.dosage,
        color: snooze.color,
        alarmSound: snooze.alarmSound,
        scheduledAt: snooze.fireAt,
        status: "due",
      });
    } else {
      expiredSnoozeIds.push(snooze.id);
      newlyMissed.push({
        id: `${snooze.medicineId}-${snooze.fireAt}`,
        medicineId: snooze.medicineId,
        medicineName: snooze.medicineName,
        dosage: snooze.dosage,
        color: snooze.color,
        scheduledAt: snooze.fireAt,
        status: "missed",
        actedAt: now.toISOString(),
      });
    }
  }

  const due = occurrences.filter((occurrence) => occurrence.status === "due");

  return { occurrences, due, newlyMissed, expiredSnoozeIds };
}
