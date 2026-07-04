"use client";

import { Moon, Sun } from "lucide-react";
import { useMedicineStore } from "@/components/providers/MedicineProvider";

export function ThemeToggle() {
  const { settings, updateSettings } = useMedicineStore();
  const isDark = settings.theme === "dark";

  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-text">Theme</p>
        <p className="text-xs text-muted">Switch between dark and light mode.</p>
      </div>
      <div className="flex items-center gap-1 rounded-full bg-white/5 p-1">
        <button
          onClick={() => updateSettings({ theme: "dark" })}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
            isDark ? "bg-primary text-white" : "text-muted hover:text-text"
          }`}
        >
          <Moon className="h-3.5 w-3.5" /> Dark
        </button>
        <button
          onClick={() => updateSettings({ theme: "light" })}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
            !isDark ? "bg-primary text-white" : "text-muted hover:text-text"
          }`}
        >
          <Sun className="h-3.5 w-3.5" /> Light
        </button>
      </div>
    </div>
  );
}
