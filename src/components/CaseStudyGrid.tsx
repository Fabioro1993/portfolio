"use client";

import { useState } from "react";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { T, useLocale } from "@/components/LocaleProvider";
import { caseStudies, domains } from "@/data/case-studies";
import type { LocalizedText } from "@/types/portfolio";

const ALL = "all";

const filters: { id: string; label: LocalizedText }[] = [
  { id: ALL, label: { es: "Todos", en: "All" } },
  // Solo dominios con casos, para que ningún filtro quede vacío.
  ...domains.filter((domain) =>
    caseStudies.some((caseStudy) => caseStudy.domain.id === domain.id),
  ),
];

export function CaseStudyGrid() {
  const { locale } = useLocale();
  const [activeId, setActiveId] = useState(ALL);

  const visible = caseStudies.filter(
    (caseStudy) => activeId === ALL || caseStudy.domain.id === activeId,
  );

  return (
    <>
      <div
        role="group"
        aria-label={locale === "es" ? "Filtrar por dominio" : "Filter by domain"}
        className="mb-6 flex flex-wrap gap-2 text-sm"
      >
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            aria-pressed={activeId === filter.id}
            onClick={() => setActiveId(filter.id)}
            className="cursor-pointer rounded-full border border-foreground/20 px-4 py-1.5 hover:border-foreground/50 aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
          >
            <T text={filter.label} />
          </button>
        ))}
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((caseStudy) => (
          <li key={caseStudy.slug}>
            <CaseStudyCard caseStudy={caseStudy} />
          </li>
        ))}
      </ul>
    </>
  );
}
