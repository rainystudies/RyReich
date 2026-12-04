import { useSyncExternalStore } from "react";

export type Theme = "night" | "day";
const KEY = "rr-theme";
const EVT = "rr-theme-change";

export function getTheme(): Theme {
  if (typeof document === "undefined") return "night";
  return document.documentElement.dataset.rrTheme === "day" ? "day" : "night";
}

export function applyTheme(t: Theme, persist = true) {
  document.documentElement.dataset.rrTheme = t;
  document.documentElement.style.colorScheme = t === "day" ? "light" : "dark";
  if (persist) {
    try {
      localStorage.setItem(KEY, t);
    } catch {
      /* storage can be blocked; the theme still changes for this visit */
    }
  }
  window.dispatchEvent(new Event(EVT));
}

export function loadSavedTheme() {
  try {
    if (localStorage.getItem(KEY) === "day") applyTheme("day", false);
  } catch {
    /* ignore */
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb);
  return () => window.removeEventListener(EVT, cb);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => "night" as Theme);
}
