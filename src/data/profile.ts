import type { Profile } from "@/types/portfolio";

// TODO: reemplazar los textos entre corchetes y los links de ejemplo.
export const profile: Profile = {
  name: "Fabiana Orozco",
  hero: {
    headline: {
      es: "[Tu titular profesional]",
      en: "[Your professional headline]",
    },
    intro: {
      es: "[Dos o tres frases sobre qué haces y para quién.]",
      en: "[Two or three sentences about what you do and for whom.]",
    },
  },
  philosophy: [
    {
      title: { es: "[Principio 1]", en: "[Principle 1]" },
      description: { es: "[Descripción]", en: "[Description]" },
    },
    {
      title: { es: "[Principio 2]", en: "[Principle 2]" },
      description: { es: "[Descripción]", en: "[Description]" },
    },
    {
      title: { es: "[Principio 3]", en: "[Principle 3]" },
      description: { es: "[Descripción]", en: "[Description]" },
    },
  ],
  stack: [
    { name: { es: "Frontend", en: "Frontend" }, items: ["[Tech 1]", "[Tech 2]"] },
    { name: { es: "Backend", en: "Backend" }, items: ["[Tech 1]", "[Tech 2]"] },
    {
      name: { es: "Infraestructura", en: "Infrastructure" },
      items: ["[Tech 1]", "[Tech 2]"],
    },
  ],
  contact: {
    message: {
      es: "[Invitación a contactarte]",
      en: "[Invitation to get in touch]",
    },
    links: [
      { label: "Email", href: "mailto:hello@example.com" },
      { label: "LinkedIn", href: "https://example.com/linkedin" },
      { label: "GitHub", href: "https://example.com/github" },
    ],
  },
};
