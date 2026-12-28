"use client";

import Link from "next/link";
import { Fragment } from "react";
import { T, useLocale } from "@/components/LocaleProvider";
import { profile } from "@/data/profile";
import type { Locale, LocalizedText } from "@/types/portfolio";

const links: { href: string; label: LocalizedText }[] = [
  { href: "/#proyectos", label: { es: "Proyectos", en: "Projects" } },
  { href: "/#filosofia", label: { es: "Filosofía", en: "Philosophy" } },
  { href: "/#stack", label: { es: "Stack", en: "Stack" } },
  { href: "/#contacto", label: { es: "Contacto", en: "Contact" } },
];

const locales: { id: Locale; name: string }[] = [
  { id: "es", name: "Español" },
  { id: "en", name: "English" },
];

export function Navbar() {
  const { locale, setLocale } = useLocale();

  return (
    <header className="sticky top-0 z-10 border-b border-foreground/10 bg-background">
      <nav
        aria-label={locale === "es" ? "Principal" : "Main"}
        className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-4 text-sm"
      >
        <Link href="/" className="mr-auto font-semibold">
          {profile.name}
        </Link>
        <div
          role="group"
          aria-label={locale === "es" ? "Idioma" : "Language"}
          className="flex items-center font-mono"
        >
          <span aria-hidden="true">[</span>
          {locales.map(({ id, name }, index) => (
            <Fragment key={id}>
              {index > 0 && <span aria-hidden="true">|</span>}
              <button
                type="button"
                lang={id}
                aria-label={`${id.toUpperCase()} – ${name}`}
                aria-pressed={locale === id}
                onClick={() => setLocale(id)}
                className="cursor-pointer px-2 py-1 uppercase text-foreground/60 hover:text-foreground aria-pressed:font-bold aria-pressed:text-foreground aria-pressed:underline aria-pressed:underline-offset-4"
              >
                {id}
              </button>
            </Fragment>
          ))}
          <span aria-hidden="true">]</span>
        </div>
        <ul className="flex w-full gap-5 sm:w-auto">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:underline">
                <T text={link.label} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
