export type Locale = "es" | "en";

/** Texto disponible en todos los idiomas del sitio. */
export type Localized = Record<Locale, string>;

export interface CaseStudy {
  /** Segmento de URL: /projects/[slug] */
  slug: string;
  title: Localized;
  summary: Localized;
  role: Localized;
  year: string;
  stack: string[];
  problem: Localized;
  solution: Localized;
  results: Localized[];
  /** Definición Mermaid de la arquitectura (opcional). */
  diagram?: string;
}

export interface StackGroup {
  name: Localized;
  items: string[];
}

export interface ContactLink {
  label: string;
  href: string;
}

export interface Principle {
  title: Localized;
  description: Localized;
}

export interface Profile {
  name: string;
  hero: {
    headline: Localized;
    intro: Localized;
  };
  philosophy: Principle[];
  stack: StackGroup[];
  contact: {
    message: Localized;
    links: ContactLink[];
  };
}
