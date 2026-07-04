"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { NAV_ITEMS } from "@/components/layout/nav-items";
import { ClockWidget } from "@/components/clock/ClockWidget";

export function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const current =
    [...NAV_ITEMS].reverse().find((item) => pathname.startsWith(item.href)) ?? NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-white/5 bg-background/80 px-4 py-3 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open menu"
          className="rounded-lg p-2 text-muted transition hover:bg-white/5 hover:text-text lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-base font-semibold text-text sm:text-lg">{current.label}</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden md:block">
          <ClockWidget compact />
        </div>
        <UserButton />
      </div>
    </header>
  );
}
