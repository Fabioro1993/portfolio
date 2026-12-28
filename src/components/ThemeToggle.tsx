"use client";

import { useSyncExternalStore } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { DEFAULT_THEME, THEME_STORAGE_KEY, type Theme } from "@/data/theme";

const THEME_CHANGE_EVENT = "themechange";

// La fuente de verdad es data-theme en <html>, que el script del layout fija antes de pintar.
function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return DEFAULT_THEME;
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

function saveTheme(theme: Theme) {
  applyTheme(theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Sin almacenamiento, el cambio dura hasta recargar.
  }
}

/** Mantiene sincronizadas las demás pestañas abiertas. */
function handleStorage(event: StorageEvent) {
  // key es null cuando se llama a localStorage.clear().
  if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
  applyTheme(event.newValue === "dark" ? "dark" : DEFAULT_THEME);
}

function subscribe(listener: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, listener);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function ThemeToggle() {
  const { locale } = useLocale();
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const label = locale === "es" ? "Modo oscuro" : "Dark mode";

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={theme === "dark"}
      title={label}
      onClick={() => saveTheme(theme === "dark" ? "light" : "dark")}
      className="cursor-pointer rounded-full border border-border bg-surface p-2 text-foreground-muted transition-colors hover:border-accent hover:text-accent"
    >
      {/* El ícono depende del CSS y no de React, para que sea correcto desde el primer pintado. */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-4"
      >
        <path
          className="dark:hidden"
          d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"
        />
        <g className="hidden dark:block">
          <circle cx={12} cy={12} r={4} />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}
