export type ThemeMode = "dark" | "light";
export type TimeFormat = "12" | "24";

export interface AppSettings {
  theme: ThemeMode;
  alarmVolume: number;
  defaultAlarmSound: string;
  timeFormat: TimeFormat;
  notificationsEnabled: boolean;
  language: string;
  timezone: string;
  customAlarmSound?: {
    name: string;
    dataUrl: string;
  };
}
