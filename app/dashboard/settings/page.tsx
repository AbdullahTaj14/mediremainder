"use client";

import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { ThemeToggle } from "@/components/settings/ThemeToggle";
import { TimeFormatToggle } from "@/components/settings/TimeFormatToggle";
import { VolumeSlider } from "@/components/settings/VolumeSlider";
import { AlarmSoundPicker } from "@/components/settings/AlarmSoundPicker";
import { NotificationPermissionCard } from "@/components/settings/NotificationPermissionCard";
import { Select } from "@/components/ui/Select";

export default function SettingsPage() {
  const { settings } = useMedicineStore();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Settings</h1>
        <p className="mt-1 text-sm text-muted">Personalize how MediReminder looks and alerts you.</p>
      </div>

      <SettingsSection title="Appearance" description="Theme and time display preferences.">
        <ThemeToggle />
        <TimeFormatToggle />
      </SettingsSection>

      <SettingsSection title="Alarm" description="Control volume and the sound played on reminders.">
        <VolumeSlider />
        <AlarmSoundPicker />
      </SettingsSection>

      <SettingsSection title="Notifications" description="Get alerted even when the tab isn't focused.">
        <NotificationPermissionCard />
      </SettingsSection>

      <SettingsSection title="General" description="Language and timezone.">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-text">Language</p>
            <p className="text-xs text-muted">More languages are coming soon.</p>
          </div>
          <Select
            disabled
            value={settings.language}
            onChange={() => {}}
            options={[{ value: "en", label: "English" }]}
          />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-text">Timezone</p>
            <p className="text-xs text-muted">Detected automatically from your device.</p>
          </div>
          <span className="rounded-xl border border-white/10 px-3 py-2 text-sm text-muted">
            {settings.timezone}
          </span>
        </div>
      </SettingsSection>
    </div>
  );
}
