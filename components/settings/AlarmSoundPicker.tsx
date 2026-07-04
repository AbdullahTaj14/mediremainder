"use client";

import { useRef } from "react";
import { toast } from "sonner";
import { Trash2, Upload, Volume2 } from "lucide-react";
import { ALARM_SOUNDS } from "@/lib/constants";
import { previewAlarmSound } from "@/lib/alarm-audio";
import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { Select } from "@/components/ui/Select";

const MAX_FILE_BYTES = 2 * 1024 * 1024;

export function AlarmSoundPicker() {
  const { settings, updateSettings } = useMedicineStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      toast.error("File too large. Please choose an MP3 under 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateSettings({
        defaultAlarmSound: "custom",
        customAlarmSound: { name: file.name, dataUrl: String(reader.result) },
      });
      toast.success("Custom alarm sound uploaded.");
    };
    reader.readAsDataURL(file);
  };

  const removeCustom = () => {
    updateSettings({ defaultAlarmSound: "default", customAlarmSound: undefined });
  };

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-text">Default Alarm Sound</p>
      <div className="flex items-center gap-2">
        <Select
          className="w-full"
          value={settings.defaultAlarmSound}
          onChange={(next) => updateSettings({ defaultAlarmSound: next })}
          options={[
            ...ALARM_SOUNDS.map((sound) => ({ value: sound.id, label: sound.name })),
            ...(settings.customAlarmSound
              ? [{ value: "custom", label: `Custom: ${settings.customAlarmSound.name}` }]
              : []),
          ]}
        />
        <button
          type="button"
          onClick={() =>
            previewAlarmSound(
              settings.defaultAlarmSound,
              settings.alarmVolume,
              settings.customAlarmSound?.dataUrl
            )
          }
          aria-label="Preview alarm sound"
          className="shrink-0 rounded-xl border border-white/10 p-2.5 text-muted transition hover:border-accent/40 hover:text-accent"
        >
          <Volume2 className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 rounded-xl border border-dashed border-white/15 px-3 py-2 text-xs font-medium text-muted transition hover:border-primary/40 hover:text-accent"
        >
          <Upload className="h-3.5 w-3.5" /> Upload custom MP3
        </button>
        {settings.customAlarmSound && (
          <button
            type="button"
            onClick={removeCustom}
            className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-muted transition hover:bg-danger/15 hover:text-danger"
          >
            <Trash2 className="h-3.5 w-3.5" /> Remove
          </button>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/mpeg,audio/mp3,audio/*"
        onChange={handleUpload}
        className="hidden"
      />
    </div>
  );
}
