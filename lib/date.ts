import { format, parse, setHours, setMinutes, setSeconds, setMilliseconds } from "date-fns";
import type { TimeFormat } from "@/types/settings";

export function getGreeting(date: Date): string {
  const hour = date.getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

export function formatTimeLabel(time: string, timeFormat: TimeFormat): string {
  const parsed = parse(time, "HH:mm", new Date());
  return format(parsed, timeFormat === "24" ? "HH:mm" : "h:mm a");
}

export function formatClockTime(date: Date, timeFormat: TimeFormat): string {
  return format(date, timeFormat === "24" ? "HH:mm:ss" : "h:mm:ss a");
}

export function combineDateAndTime(base: Date, time: string): Date {
  const [hours, minutes] = time.split(":").map(Number);
  return setMilliseconds(setSeconds(setMinutes(setHours(base, hours), minutes), 0), 0);
}

export function dateKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function sortTimes(times: string[]): string[] {
  return [...times].sort((a, b) => a.localeCompare(b));
}

export type Meridiem = "AM" | "PM";

export function to24Hour(hour12: number, minute: number, meridiem: Meridiem): string {
  let hour = hour12 % 12;
  if (meridiem === "PM") hour += 12;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function from24Hour(time: string): { hour12: number; minute: number; meridiem: Meridiem } {
  const [hours, minutes] = time.split(":").map(Number);
  const meridiem: Meridiem = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return { hour12, minute: minutes, meridiem };
}
