"use client";

import { useMedicineStore } from "@/components/providers/MedicineProvider";

export function TimeFormatToggle() {
  const { settings, updateSettings } = useMedicineStore();

  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-text">Time Format</p>
        <p className="text-xs text-muted">Choose how times are displayed across the app.</p>
      </div>
      <div className="flex items-center gap-1 rounded-full bg-white/5 p-1">
        <button
          onClick={() => updateSettings({ timeFormat: "12" })}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
            settings.timeFormat === "12" ? "bg-primary text-white" : "text-muted hover:text-text"
          }`}
        >
          12-hour
        </button>
        <button
          onClick={() => updateSettings({ timeFormat: "24" })}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
            settings.timeFormat === "24" ? "bg-primary text-white" : "text-muted hover:text-text"
          }`}
        >
          24-hour
        </button>
      </div>
    </div>
  );
}
