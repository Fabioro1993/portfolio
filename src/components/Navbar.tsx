"use client";

import Link from "next/link";
import { Fragment } from "react";
import { T, useLocale } from "@/components/LocaleProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/profile";
import type { Locale, LocalizedText } from "@/types/portfolio";

const links: { href: string; label: LocalizedText }[] = [
  { href: "/#proyectos", label: { es: "Proyectos", en: "Projects" } },
  { href: "/#experiencia", label: { es: "Experiencia", en: "Experience" } },
  { href: "/#sobre-mi", label: { es: "Sobre mí", en: "About" } },
  { href: "/#open-source", label: { es: "Open source", en: "Open source" } },
  { href: "/#contacto", label: { es: "Contacto", en: "Contact" } },
];

const locales: { id: Locale; name: string }[] = [
  { id: "es", name: "Español" },
  { id: "en", name: "English" },
];

export function Navbar() {
  const { locale, setLocale } = useLocale();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/85 backdrop-blur">
      <nav
        aria-label={locale === "es" ? "Principal" : "Main"}
        className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-6 py-3 sm:gap-x-6 text-sm"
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
                className="cursor-pointer px-2 py-1 uppercase text-foreground/60 hover:text-foreground aria-pressed:font-bold aria-pressed:text-accent aria-pressed:underline aria-pressed:underline-offset-4"
              >
                {id}
              </button>
            </Fragment>
          ))}
          <span aria-hidden="true">]</span>
        </div>
        <ThemeToggle />
        <ul className="flex w-full gap-5 overflow-x-auto whitespace-nowrap md:w-auto">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-foreground-muted transition-colors hover:text-accent">
                <T text={link.label} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
