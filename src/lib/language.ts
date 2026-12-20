/**
 * EN/FIL language store.
 *
 * EN is the default and the prerendered language (server snapshot), so
 * no-JS and first paint are English; after hydration the stored choice
 * (localStorage, or ?lang=fil in a shared deep link) takes over through
 * useSyncExternalStore — the same hydration-safe trick as the clock.
 * Filipino shortcut labels are retained in both languages by design;
 * only chrome, headings and plain-language summaries switch. Data values,
 * proper nouns and source titles stay as published.
 */
import { useEffect, useSyncExternalStore } from "react";

export type Language = "en" | "fil";

const STORAGE_KEY = "betterkabugao-lang";
let current: Language | null = null;
const listeners = new Set<() => void>();

function readInitial(): Language {
  if (typeof window === "undefined") return "en";
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "fil" || param === "en") return param;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "fil" || stored === "en") return stored;
  } catch {
    // Storage may be unavailable; EN default stands.
  }
  return "en";
}

function getSnapshot(): Language {
  if (current === null) current = readInitial();
  return current;
}

function getServerSnapshot(): Language {
  return "en";
}

/**
 * Point <html lang> at the active language. The prerendered HTML always
 * says lang="en", so on a reload or deep link with a stored / ?lang=fil
 * choice the content switched to Filipino while the attribute stayed "en"
 * (QA P2) — screen readers then pronounce Filipino as English. Called
 * before hydration in main.tsx and from useLanguage's effect, so the
 * attribute matches the content however the page was reached, and
 * switches back with the toggle.
 */
export function syncDocumentLanguage(): Language {
  const lang = getSnapshot();
  if (typeof document !== "undefined" && document.documentElement.lang !== lang) {
    document.documentElement.lang = lang;
  }
  return lang;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setLanguage(lang: Language): void {
  current = lang;
  if (typeof document !== "undefined") document.documentElement.lang = lang;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
    const url = new URL(window.location.href);
    if (lang === "fil") url.searchParams.set("lang", "fil");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
  } catch {
    // Non-fatal: the toggle still applies for this session.
  }
  listeners.forEach((listener) => listener());
}

export function useLanguage(): {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (en: string, fil: string) => string;
} {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  useEffect(() => {
    syncDocumentLanguage();
  }, [lang]);
  return {
    lang,
    setLang: setLanguage,
    t: (en: string, fil: string) => (lang === "fil" ? fil : en),
  };
}
