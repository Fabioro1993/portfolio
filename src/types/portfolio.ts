export type Locale = "es" | "en";

export const DEFAULT_LOCALE: Locale = "es";

/** Texto disponible en todos los idiomas del sitio. */
export type LocalizedText = Record<Locale, string>;

export type DomainId =
  | "operations-integrations"
  | "ai-security"
  | "healthtech-multitenant";

/** Área a la que pertenece un caso; se usa para filtrar la portada. */
export interface Domain {
  id: DomainId;
  label: LocalizedText;
}

export interface Diagram {
  /** Ruta dentro de public/ para cada idioma; ambas versiones miden lo mismo. */
  src: LocalizedText;
  width: number;
  height: number;
  /** Explica el flujo; se muestra aunque el SVG no cargue. */
  description: LocalizedText;
}

export interface CaseStudy {
  /** Segmento de URL: /projects/[slug] */
  slug: string;
  domain: Domain;
  title: LocalizedText;
  summary: LocalizedText;
  role: LocalizedText;
  /** Año o rango, p. ej. "2025–2026". */
  year: string;
  /** Estado del proyecto y visibilidad del código. */
  status: LocalizedText;
  stack: string[];
  problem: LocalizedText;
  solution: LocalizedText;
  results: LocalizedText[];
  diagram?: Diagram;
  links?: ExternalLink[];
  /** Repositorio público del SDK; agrega un enlace directo en la tarjeta. */
  publicRepoUrl?: string;
}

export interface StackGroup {
  name: LocalizedText;
  items: string[];
}

export interface ExternalLink {
  label: string;
  href: string;
}

export interface OpenSourceProject {
  name: string;
  description: LocalizedText;
  href: string;
}

export interface Principle {
  title: LocalizedText;
  description: LocalizedText;
}

export interface Profile {
  name: string;
  hero: {
    role: LocalizedText;
    headline: LocalizedText;
    intro: LocalizedText;
  };
  philosophy: Principle[];
  stack: StackGroup[];
  openSourceProjects: OpenSourceProject[];
  contact: {
    message: LocalizedText;
    links: ExternalLink[];
  };
}
