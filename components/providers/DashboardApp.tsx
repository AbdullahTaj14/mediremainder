"use client";

import type { ReactNode } from "react";
import { MedicineProvider } from "@/components/providers/MedicineProvider";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { AlarmSystem } from "@/components/alarm/AlarmSystem";

export default function DashboardApp({ children }: { children: ReactNode }) {
  return (
    <MedicineProvider>
      <DashboardShell>{children}</DashboardShell>
      <AlarmSystem />
    </MedicineProvider>
  );
}
