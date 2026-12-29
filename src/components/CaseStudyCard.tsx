import Link from "next/link";
import { T } from "@/components/LocaleProvider";
import { OutboundLink } from "@/components/OutboundLink";
import { ProjectIllustration } from "@/components/ProjectIllustration";
import { TechChips } from "@/components/TechChips";
import type { CaseStudy } from "@/types/portfolio";

const COMPACT_STACK_SIZE = 3;

/**
 * Toda la tarjeta es clicable porque el ::after del título la cubre. El enlace
 * al repositorio queda encima, como hermano y no anidado.
 */
export function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const { featured, highlight } = caseStudy;

  return (
    <article
      data-domain={caseStudy.domain.id}
      className={`group relative flex h-full flex-col gap-3 rounded-xl border border-border bg-surface shadow-sm transition hover:border-domain hover:shadow-md motion-safe:hover:-translate-y-0.5 ${
        featured
          ? "bg-linear-to-br from-domain/10 to-transparent to-60% p-6 sm:p-8"
          : "p-5"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2 text-xs font-medium text-domain">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-domain" />
            <T text={caseStudy.domain.label} />
          </p>
          <h3
            className={`font-semibold tracking-tight ${featured ? "text-2xl" : "text-lg"}`}
          >
            <Link
              href={`/projects/${caseStudy.slug}`}
              className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-3 focus-visible:after:outline-accent"
            >
              <T text={caseStudy.title} />
              <span
                aria-hidden="true"
                className="ml-2 inline-block text-domain transition-transform motion-safe:group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </h3>
          <p className={`text-foreground-muted ${featured ? "" : "text-sm"}`}>
            <T text={caseStudy.summary} />
          </p>
        </div>
        {caseStudy.illustration && (
          <ProjectIllustration
            illustration={caseStudy.illustration}
            className="size-20 sm:size-32"
          />
        )}
      </div>
      <p className="mt-auto pt-3">
        <span
          className={`block font-semibold tracking-tight text-domain ${
            featured ? "text-4xl" : "text-xl"
          }`}
        >
          <T text={highlight.value} />
        </span>{" "}
        <span className="text-sm text-foreground-muted">
          <T text={highlight.label} />
        </span>
      </p>
      <TechChips
        items={caseStudy.stack}
        max={featured ? undefined : COMPACT_STACK_SIZE}
      />
      {caseStudy.publicRepoUrl && (
        <OutboundLink
          href={caseStudy.publicRepoUrl}
          className="relative z-1 self-start py-1 text-sm font-medium text-accent underline underline-offset-4"
        >
          <T text={{ es: "Ver SDK en GitHub", en: "View SDK on GitHub" }} />
        </OutboundLink>
      )}
    </article>
  );
}
