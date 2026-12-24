"use client";

import Link from "next/link";
import { T, useLocale } from "@/components/LocaleProvider";
import { profile } from "@/data/profile";
import type { Locale, Localized } from "@/types/portfolio";

const links: { href: string; label: Localized }[] = [
  { href: "/#proyectos", label: { es: "Proyectos", en: "Projects" } },
  { href: "/#filosofia", label: { es: "Filosofía", en: "Philosophy" } },
  { href: "/#stack", label: { es: "Stack", en: "Stack" } },
  { href: "/#contacto", label: { es: "Contacto", en: "Contact" } },
];

const locales: Locale[] = ["es", "en"];

export function Navbar() {
  const { locale, setLocale } = useLocale();

  return (
    <header className="sticky top-0 z-10 border-b border-foreground/10 bg-background">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-4 text-sm">
        <Link href="/" className="mr-auto font-semibold">
          {profile.name}
        </Link>
        <ul className="order-last flex w-full gap-5 sm:order-none sm:w-auto">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:underline">
                <T text={link.label} />
              </Link>
            </li>
          ))}
        </ul>
        <div
          role="group"
          aria-label={locale === "es" ? "Idioma" : "Language"}
          className="flex gap-1 font-mono"
        >
          {locales.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={locale === option}
              onClick={() => setLocale(option)}
              className="cursor-pointer rounded px-2 py-1 uppercase aria-pressed:bg-foreground aria-pressed:text-background"
            >
              {option}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
