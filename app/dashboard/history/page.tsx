"use client";

import { useMemo, useState } from "react";
import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { HistoryFilters } from "@/components/history/HistoryFilters";
import { HistoryTable } from "@/components/history/HistoryTable";
import type { ReminderStatus } from "@/types/history";

export default function HistoryPage() {
  const { history } = useMedicineStore();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ReminderStatus | "all">("all");

  const filtered = useMemo(() => {
    return [...history]
      .filter((entry) =>
        entry.medicineName.toLowerCase().includes(search.trim().toLowerCase())
      )
      .filter((entry) => status === "all" || entry.status === status)
      .sort((a, b) => new Date(b.actedAt).getTime() - new Date(a.actedAt).getTime());
  }, [history, search, status]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-text">History</h1>
        <p className="mt-1 text-sm text-muted">Review every past reminder and its outcome.</p>
      </div>
      <HistoryFilters
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
      />
      <HistoryTable entries={filtered} />
    </div>
  );
}
