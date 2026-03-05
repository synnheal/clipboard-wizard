const STORAGE_VERSION = 1;
const VERSION_KEY = "clipboard-wizard-version";

export function getStorageItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const item = localStorage.getItem(key);
    if (item === null) return fallback;
    return JSON.parse(item) as T;
  } catch {
    return fallback;
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable
  }
}

export function removeStorageItem(key: string): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(key);
}

export function checkAndMigrateStorage(): void {
  if (typeof window === "undefined") return;
  const version = getStorageItem<number>(VERSION_KEY, 0);
  if (version < STORAGE_VERSION) {
    // Future migrations go here
    setStorageItem(VERSION_KEY, STORAGE_VERSION);
  }
}
