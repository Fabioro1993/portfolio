"use client";

import { useEffect } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { profile } from "@/data/profile";
import { DEFAULT_LOCALE, type LocalizedText } from "@/types/portfolio";

/**
 * Traduce el título de la pestaña. generateMetadata corre en el servidor, que no
 * conoce el idioma elegido, y siempre lo entrega en español.
 */
export function LocalizedDocumentTitle({ title }: { title: LocalizedText }) {
  const { locale } = useLocale();

  useEffect(() => {
    // Mismo formato que title.template en el layout.
    const serverTitle = `${title[DEFAULT_LOCALE]} | ${profile.name}`;
    const localizedTitle = `${title[locale]} | ${profile.name}`;
    document.title = localizedTitle;
    if (localizedTitle === serverTitle) return;

    // Next puede escribir su título después de este efecto. Solo se reemplaza el
    // de este proyecto, para no pisar el de la página siguiente al navegar.
    const observer = new MutationObserver(() => {
      if (document.title === serverTitle) document.title = localizedTitle;
    });
    observer.observe(document.head, {
      childList: true,
      characterData: true,
      subtree: true,
    });
    return () => observer.disconnect();
  }, [locale, title]);

  return null;
}
