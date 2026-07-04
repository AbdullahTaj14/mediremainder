"use client";

import { Volume1, Volume2 } from "lucide-react";
import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { previewAlarmSound } from "@/lib/alarm-audio";

export function VolumeSlider() {
  const { settings, updateSettings } = useMedicineStore();

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-text">Alarm Volume</p>
        <button
          onClick={() =>
            previewAlarmSound(
              settings.defaultAlarmSound,
              settings.alarmVolume,
              settings.customAlarmSound?.dataUrl
            )
          }
          className="rounded-lg p-1.5 text-muted transition hover:bg-white/5 hover:text-accent"
          aria-label="Preview volume"
        >
          <Volume2 className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <Volume1 className="h-4 w-4 shrink-0 text-muted" />
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={settings.alarmVolume}
          onChange={(e) => updateSettings({ alarmVolume: Number(e.target.value) })}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-primary"
        />
        <span className="w-10 shrink-0 text-right text-xs text-muted">
          {Math.round(settings.alarmVolume * 100)}%
        </span>
      </div>
    </div>
  );
}
