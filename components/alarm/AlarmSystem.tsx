"use client";

import { useEffect, useRef } from "react";
import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { useNotifications } from "@/hooks/useNotifications";
import { startAlarmSound, type AlarmPlayerHandle } from "@/lib/alarm-audio";
import { AlarmModal } from "@/components/alarm/AlarmModal";

export function AlarmSystem() {
  const { due, now, settings, markTaken, markSkipped, snoozeReminder, isHydrated } =
    useMedicineStore();
  const { notify } = useNotifications();
  const notifiedRef = useRef<Set<string>>(new Set());
  const playerRef = useRef<AlarmPlayerHandle | null>(null);

  const current = isHydrated ? due[0] ?? null : null;

  useEffect(() => {
    for (const occurrence of due) {
      if (notifiedRef.current.has(occurrence.key)) continue;
      notifiedRef.current.add(occurrence.key);
      notify("Time to take your medicine!", `${occurrence.medicineName} — ${occurrence.dosage}`);
    }
    const activeKeys = new Set(due.map((o) => o.key));
    for (const key of notifiedRef.current) {
      if (!activeKeys.has(key)) notifiedRef.current.delete(key);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [due]);

  useEffect(() => {
    playerRef.current?.stop();
    playerRef.current = null;
    if (!current) return;
    playerRef.current = startAlarmSound(
      current.alarmSound || settings.defaultAlarmSound,
      settings.alarmVolume,
      settings.customAlarmSound?.dataUrl
    );
    return () => {
      playerRef.current?.stop();
      playerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.key]);

  if (!current) return null;

  return (
    <AlarmModal
      occurrence={current}
      queueCount={due.length}
      now={now}
      onTaken={() => markTaken(current)}
      onSnooze={() => snoozeReminder(current)}
      onSkip={() => markSkipped(current)}
    />
  );
}
