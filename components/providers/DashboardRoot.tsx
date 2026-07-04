"use client";

import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

// The dashboard is a live, second-by-second client experience (clock, reminder
// engine, localStorage-backed state) — SSR-ing it would only ever mismatch
// against the client's clock/storage on hydration, so it's skipped entirely.
const DashboardApp = dynamic(() => import("@/components/providers/DashboardApp"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <Loader2 className="h-6 w-6 animate-spin text-muted" />
    </div>
  ),
});

export function DashboardRoot({ children }: { children: ReactNode }) {
  return <DashboardApp>{children}</DashboardApp>;
}
