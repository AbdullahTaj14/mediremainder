"use client";

import { useCallback, useSyncExternalStore } from "react";
import { readStorage, writeStorage } from "@/lib/storage";

type Listener = () => void;

const listenersByKey = new Map<string, Set<Listener>>();
const cache = new Map<string, unknown>();

function getListeners(key: string): Set<Listener> {
  let set = listenersByKey.get(key);
  if (!set) {
    set = new Set();
    listenersByKey.set(key, set);
  }
  return set;
}

function readCached<T>(key: string, fallback: T): T {
  if (!cache.has(key)) cache.set(key, readStorage(key, fallback));
  return cache.get(key) as T;
}

/**
 * Reads/writes a localStorage-backed value via useSyncExternalStore, so the
 * server snapshot (fallback) and the real client snapshot never trigger a
 * hydration mismatch — React reconciles the two automatically post-mount.
 */
export function usePersistentState<T>(
  key: string,
  fallback: T
): [T, (updater: T | ((prev: T) => T)) => void] {
  const subscribe = useCallback(
    (onStoreChange: Listener) => {
      const listeners = getListeners(key);
      listeners.add(onStoreChange);
      return () => listeners.delete(onStoreChange);
    },
    [key]
  );

  const getSnapshot = useCallback(() => readCached(key, fallback), [key, fallback]);
  const getServerSnapshot = useCallback(() => fallback, [fallback]);

  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setValue = useCallback(
    (updater: T | ((prev: T) => T)) => {
      const prev = readCached(key, fallback);
      const next = typeof updater === "function" ? (updater as (p: T) => T)(prev) : updater;
      cache.set(key, next);
      writeStorage(key, next);
      getListeners(key).forEach((listener) => listener());
    },
    [key, fallback]
  );

  return [value, setValue];
}
