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

// sort es estable: dentro de cada grupo se mantiene el orden de los datos.
const orderedCaseStudies = [...caseStudies].sort(
  (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
);

export function CaseStudyGrid() {
  const { locale } = useLocale();
  const [activeId, setActiveId] = useState(ALL);

  const visible = orderedCaseStudies.filter(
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
            data-domain={filter.id}
            aria-pressed={activeId === filter.id}
            onClick={() => setActiveId(filter.id)}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:font-medium aria-pressed:text-accent"
          >
            {filter.id !== ALL && (
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-domain"
              />
            )}
            <T text={filter.label} />
          </button>
        ))}
      </div>
      <ul
        className={`grid gap-5 sm:grid-cols-2 ${activeId === ALL ? "lg:grid-cols-4" : ""}`}
      >
        {visible.map((caseStudy) => (
          <li
            key={caseStudy.slug}
            className={
              activeId === ALL && caseStudy.featured ? "sm:col-span-2" : ""
            }
          >
            <CaseStudyCard caseStudy={caseStudy} />
          </li>
        ))}
      </ul>
    </>
  );
}
