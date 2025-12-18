// src/utils/storage.js

const isBrowser = typeof window !== "undefined";

export function getFromStorage(key, defaultValue = null) {
  if (!isBrowser) return defaultValue;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function setInStorage(key, value) {
  if (!isBrowser) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota / privacy errors
  }
}

export function removeFromStorage(key) {
  if (!isBrowser) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export function clearStorage() {
  if (!isBrowser) return;
  try {
    window.localStorage.clear();
  } catch {
    // ignore
  }
}
