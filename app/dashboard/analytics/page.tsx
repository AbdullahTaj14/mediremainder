"use client";

import { useMemo } from "react";
import { Flame, PieChart, TrendingUp, XCircle } from "lucide-react";
import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { computeAnalytics } from "@/lib/analytics";
import { AnalyticsStat } from "@/components/analytics/AnalyticsStat";
import { BarChart } from "@/components/charts/BarChart";

export default function AnalyticsPage() {
  const { medicines, history, now } = useMedicineStore();
  const minuteBucket = Math.floor(now.getTime() / 60000);
  const analytics = useMemo(
    () => computeAnalytics(medicines, history, now),
    // Recompute once a minute rather than every tick to avoid churn.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [medicines, history, minuteBucket]
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Analytics</h1>
        <p className="mt-1 text-sm text-muted">
          Track your adherence trends over the last 7 and 30 days.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AnalyticsStat
          index={0}
          label="Weekly Completion"
          value={analytics.weeklyCompletionPct}
          suffix="%"
          icon={TrendingUp}
        />
        <AnalyticsStat
          index={1}
          label="Monthly Completion"
          value={analytics.monthlyCompletionPct}
          suffix="%"
          icon={PieChart}
        />
        <AnalyticsStat
          index={2}
          label="Current Streak"
          value={analytics.currentStreak}
          suffix=" days"
          icon={Flame}
        />
        <AnalyticsStat
          index={3}
          label="Missed Percentage"
          value={analytics.missedPercentagePct}
          suffix="%"
          icon={XCircle}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-3xl border border-white/5 bg-surface/60 p-5 sm:p-6">
          <h2 className="text-base font-semibold text-text">Completion by Day of Week</h2>
          <p className="mt-1 text-xs text-muted">Adherence rate across the last 30 days.</p>
          <div className="mt-6">
            <BarChart
              data={analytics.completionByWeekday.map((d) => ({ label: d.label, value: d.pct }))}
              valueSuffix="%"
              emptyLabel="No adherence data yet."
            />
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-surface/60 p-5 sm:p-6">
          <h2 className="text-base font-semibold text-text">Medicine Frequency</h2>
          <p className="mt-1 text-xs text-muted">Doses taken per medicine, all time.</p>
          <div className="mt-6">
            <BarChart
              data={analytics.medicineFrequency.map((m) => ({
                label: m.name,
                value: m.count,
                color: m.color,
              }))}
              emptyLabel="No doses taken yet."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
