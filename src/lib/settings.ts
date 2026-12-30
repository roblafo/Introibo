"use client";

import { useSyncExternalStore } from "react";

/** Small reading preferences, remembered in this browser. */
const DEFAULTS = {
  showEnglish: true,
  showSounds: true,
  /** Print consonantal i as j, as many hand missals do. */
  spellWithJ: false,
};
type Settings = typeof DEFAULTS;

const KEY = "introibo.settings.v1";
let settings: Settings | null = null;
const listeners = new Set<() => void>();

function read(): Settings {
  if (settings) return settings;
  try {
    settings = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    settings = DEFAULTS;
  }
  return settings!;
}

export function setSetting<K extends keyof Settings>(key: K, value: Settings[K]) {
  settings = { ...read(), [key]: value };
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    // The choice still holds until the page closes.
  }
  for (const l of listeners) l();
}

export const useSettings = (): Settings =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
    read,
    () => DEFAULTS,
  );
