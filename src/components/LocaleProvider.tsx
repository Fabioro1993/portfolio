"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  type Locale,
  type LocalizedText,
} from "@/types/portfolio";

const STORAGE_KEY = "locale";

// El idioma vive fuera de React: el HTML prerenderizado usa DEFAULT_LOCALE y,
// tras hidratar, useSyncExternalStore aplica el guardado sin error de hidratación.
let current: Locale | null = null;
const listeners = new Set<() => void>();

function readStoredLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "es" || stored === "en" ? stored : DEFAULT_LOCALE;
  } catch {
    // localStorage puede estar bloqueado por el navegador.
    return DEFAULT_LOCALE;
  }
}

function getSnapshot(): Locale {
  current ??= readStoredLocale();
  return current;
}

function getServerSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function setLocale(locale: Locale) {
  current = locale;
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Sin almacenamiento, el cambio dura hasta recargar.
  }
  notify();
}

/** Mantiene sincronizadas las demás pestañas abiertas. */
function handleStorage(event: StorageEvent) {
  // key es null cuando se llama a localStorage.clear().
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  current = readStoredLocale();
  notify();
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", handleStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext value={{ locale, setLocale }}>{children}</LocaleContext>
  );
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale debe usarse dentro de <LocaleProvider>");
  }
  return context;
}

/** Muestra un texto en el idioma activo; permite que las páginas sigan siendo Server Components. */
export function T({ text }: { text: LocalizedText }) {
  const { locale } = useLocale();
  return text[locale];
}
