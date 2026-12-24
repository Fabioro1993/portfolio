import type { CaseStudy } from "@/types/portfolio";

// TODO: reemplazar los textos entre corchetes por los casos reales.
// El orden del arreglo es el orden de la grilla en la home.
export const caseStudies: CaseStudy[] = [
  {
    slug: "caso-1",
    title: { es: "[Caso de estudio 1]", en: "[Case study 1]" },
    summary: { es: "[Resumen en una frase]", en: "[One-sentence summary]" },
    role: { es: "[Tu rol]", en: "[Your role]" },
    year: "[Año]",
    stack: ["[Tech 1]", "[Tech 2]"],
    problem: { es: "[El problema]", en: "[The problem]" },
    solution: { es: "[La solución]", en: "[The solution]" },
    results: [{ es: "[Resultado medible]", en: "[Measurable result]" }],
    diagram: `flowchart LR
  A[Cliente] --> B[API]
  B --> C[(Base de datos)]`,
  },
  {
    slug: "caso-2",
    title: { es: "[Caso de estudio 2]", en: "[Case study 2]" },
    summary: { es: "[Resumen en una frase]", en: "[One-sentence summary]" },
    role: { es: "[Tu rol]", en: "[Your role]" },
    year: "[Año]",
    stack: ["[Tech 1]", "[Tech 2]"],
    problem: { es: "[El problema]", en: "[The problem]" },
    solution: { es: "[La solución]", en: "[The solution]" },
    results: [{ es: "[Resultado medible]", en: "[Measurable result]" }],
  },
  {
    slug: "caso-3",
    title: { es: "[Caso de estudio 3]", en: "[Case study 3]" },
    summary: { es: "[Resumen en una frase]", en: "[One-sentence summary]" },
    role: { es: "[Tu rol]", en: "[Your role]" },
    year: "[Año]",
    stack: ["[Tech 1]", "[Tech 2]"],
    problem: { es: "[El problema]", en: "[The problem]" },
    solution: { es: "[La solución]", en: "[The solution]" },
    results: [{ es: "[Resultado medible]", en: "[Measurable result]" }],
  },
  {
    slug: "caso-4",
    title: { es: "[Caso de estudio 4]", en: "[Case study 4]" },
    summary: { es: "[Resumen en una frase]", en: "[One-sentence summary]" },
    role: { es: "[Tu rol]", en: "[Your role]" },
    year: "[Año]",
    stack: ["[Tech 1]", "[Tech 2]"],
    problem: { es: "[El problema]", en: "[The problem]" },
    solution: { es: "[La solución]", en: "[The solution]" },
    results: [{ es: "[Resultado medible]", en: "[Measurable result]" }],
  },
  {
    slug: "caso-5",
    title: { es: "[Caso de estudio 5]", en: "[Case study 5]" },
    summary: { es: "[Resumen en una frase]", en: "[One-sentence summary]" },
    role: { es: "[Tu rol]", en: "[Your role]" },
    year: "[Año]",
    stack: ["[Tech 1]", "[Tech 2]"],
    problem: { es: "[El problema]", en: "[The problem]" },
    solution: { es: "[La solución]", en: "[The solution]" },
    results: [{ es: "[Resultado medible]", en: "[Measurable result]" }],
  },
  {
    slug: "caso-6",
    title: { es: "[Caso de estudio 6]", en: "[Case study 6]" },
    summary: { es: "[Resumen en una frase]", en: "[One-sentence summary]" },
    role: { es: "[Tu rol]", en: "[Your role]" },
    year: "[Año]",
    stack: ["[Tech 1]", "[Tech 2]"],
    problem: { es: "[El problema]", en: "[The problem]" },
    solution: { es: "[La solución]", en: "[The solution]" },
    results: [{ es: "[Resultado medible]", en: "[Measurable result]" }],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}
