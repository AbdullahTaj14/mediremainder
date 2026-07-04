import type { ReactNode } from "react";
import { DashboardRoot } from "@/components/providers/DashboardRoot";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <DashboardRoot>{children}</DashboardRoot>;
}
