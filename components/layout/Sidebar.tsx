import Link from "next/link";
import { Pill } from "lucide-react";
import { SidebarNav } from "@/components/layout/SidebarNav";

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-white/5 bg-surface/60 px-4 py-6 lg:flex">
      <Link href="/dashboard" className="mb-8 flex items-center gap-2 px-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/20">
          <Pill className="h-5 w-5" />
        </span>
        <span className="text-lg font-semibold tracking-tight text-text">MediReminder</span>
      </Link>
      <SidebarNav />
      <div className="mt-auto rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 p-4 text-xs text-muted">
        Stay consistent with your medication schedule — every dose counts.
      </div>
    </aside>
  );
}
