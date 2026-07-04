export const STORAGE_KEYS = {
  medicines: "medireminder:medicines",
  history: "medireminder:history",
  settings: "medireminder:settings",
  snoozes: "medireminder:snoozes",
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable; fail silently, state stays in-memory.
  }
}
