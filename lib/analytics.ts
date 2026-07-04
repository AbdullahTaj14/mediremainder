import { subDays, isSameDay } from "date-fns";
import { DAY_LABELS } from "@/lib/constants";
import type { HistoryEntry } from "@/types/history";
import type { DayOfWeek, Medicine } from "@/types/medicine";

interface DayBucket {
  date: Date;
  total: number;
  taken: number;
  missed: number;
}

function scheduledCountForDate(medicines: Medicine[], date: Date): number {
  const dow = date.getDay() as DayOfWeek;
  let count = 0;
  for (const medicine of medicines) {
    if (!medicine.active) continue;
    if (!medicine.days.includes(dow)) continue;
    count += medicine.times.length;
  }
  return count;
}

function buildDayBuckets(
  medicines: Medicine[],
  history: HistoryEntry[],
  referenceDate: Date,
  windowDays: number
): DayBucket[] {
  const buckets: DayBucket[] = [];
  for (let i = windowDays - 1; i >= 0; i--) {
    const date = subDays(referenceDate, i);
    const entriesForDay = history.filter((entry) => isSameDay(new Date(entry.scheduledAt), date));
    buckets.push({
      date,
      total: scheduledCountForDate(medicines, date),
      taken: entriesForDay.filter((e) => e.status === "taken").length,
      missed: entriesForDay.filter((e) => e.status === "missed").length,
    });
  }
  return buckets;
}

export interface MedicineFrequencyItem {
  medicineId: string;
  name: string;
  color: string;
  count: number;
}

export interface AnalyticsResult {
  weeklyCompletionPct: number;
  monthlyCompletionPct: number;
  missedPercentagePct: number;
  currentStreak: number;
  medicineFrequency: MedicineFrequencyItem[];
  completionByWeekday: { day: DayOfWeek; label: string; pct: number }[];
}

function averageCompletion(buckets: DayBucket[]): number {
  const active = buckets.filter((b) => b.total > 0);
  if (active.length === 0) return 0;
  const sum = active.reduce((acc, b) => acc + b.taken / b.total, 0);
  return Math.round((sum / active.length) * 100);
}

export function computeAnalytics(
  medicines: Medicine[],
  history: HistoryEntry[],
  referenceDate: Date
): AnalyticsResult {
  const last7 = buildDayBuckets(medicines, history, referenceDate, 7);
  const last30 = buildDayBuckets(medicines, history, referenceDate, 30);

  const totalScheduled30 = last30.reduce((acc, b) => acc + b.total, 0);
  const totalMissed30 = last30.reduce((acc, b) => acc + b.missed, 0);

  let currentStreak = 0;
  for (let i = last30.length - 1; i >= 0; i--) {
    const bucket = last30[i];
    if (bucket.total === 0) continue;
    if (bucket.taken >= bucket.total) currentStreak += 1;
    else break;
  }

  const frequencyMap = new Map<string, MedicineFrequencyItem>();
  for (const entry of history) {
    if (entry.status !== "taken") continue;
    const existing = frequencyMap.get(entry.medicineId);
    if (existing) existing.count += 1;
    else
      frequencyMap.set(entry.medicineId, {
        medicineId: entry.medicineId,
        name: entry.medicineName,
        color: entry.color,
        count: 1,
      });
  }
  const medicineFrequency = [...frequencyMap.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const weekdayBuckets: Record<DayOfWeek, { total: number; taken: number }> = {
    0: { total: 0, taken: 0 },
    1: { total: 0, taken: 0 },
    2: { total: 0, taken: 0 },
    3: { total: 0, taken: 0 },
    4: { total: 0, taken: 0 },
    5: { total: 0, taken: 0 },
    6: { total: 0, taken: 0 },
  };
  for (const bucket of last30) {
    const dow = bucket.date.getDay() as DayOfWeek;
    weekdayBuckets[dow].total += bucket.total;
    weekdayBuckets[dow].taken += bucket.taken;
  }
  const completionByWeekday = (Object.keys(weekdayBuckets) as unknown as DayOfWeek[])
    .map(Number)
    .sort((a, b) => a - b)
    .map((day) => {
      const dayKey = day as DayOfWeek;
      const { total, taken } = weekdayBuckets[dayKey];
      return {
        day: dayKey,
        label: DAY_LABELS[dayKey],
        pct: total > 0 ? Math.round((taken / total) * 100) : 0,
      };
    });

  return {
    weeklyCompletionPct: averageCompletion(last7),
    monthlyCompletionPct: averageCompletion(last30),
    missedPercentagePct:
      totalScheduled30 > 0 ? Math.round((totalMissed30 / totalScheduled30) * 100) : 0,
    currentStreak,
    medicineFrequency,
    completionByWeekday,
  };
}
