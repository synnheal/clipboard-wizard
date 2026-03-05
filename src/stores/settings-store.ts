"use client";

import { create } from "zustand";
import { getStorageItem, setStorageItem } from "@/lib/utils/storage";

const SETTINGS_KEY = "clipboard-wizard-settings";

interface Settings {
  autoRun: boolean;
  debounceMs: number;
}

interface SettingsState extends Settings {
  setAutoRun: (autoRun: boolean) => void;
  setDebounceMs: (ms: number) => void;
  loadSettingsFromStorage: () => void;
}

const DEFAULT_SETTINGS: Settings = {
  autoRun: false,
  debounceMs: 300,
};

export const useSettingsStore = create<SettingsState>((set, get) => ({
  ...DEFAULT_SETTINGS,

  setAutoRun: (autoRun) => {
    set({ autoRun });
    setStorageItem(SETTINGS_KEY, { ...get(), autoRun });
  },

  setDebounceMs: (debounceMs) => {
    set({ debounceMs });
    setStorageItem(SETTINGS_KEY, { ...get(), debounceMs });
  },

  loadSettingsFromStorage: () => {
    const stored = getStorageItem<Settings>(SETTINGS_KEY, DEFAULT_SETTINGS);
    set(stored);
  },
}));
