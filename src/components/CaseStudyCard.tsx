import Link from "next/link";
import { T } from "@/components/LocaleProvider";
import { OutboundLink } from "@/components/OutboundLink";
import type { CaseStudy } from "@/types/portfolio";

/**
 * Toda la tarjeta es clicable porque el ::after del título la cubre. El enlace
 * al repositorio queda encima, como hermano y no anidado.
 */
export function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <article className="relative flex h-full flex-col gap-3 rounded-lg border border-foreground/15 p-6 transition-colors hover:border-foreground/50">
      <p className="text-xs text-foreground/70">
        <T text={caseStudy.domain.label} />
      </p>
      <h3 className="text-lg font-semibold">
        <Link
          href={`/projects/${caseStudy.slug}`}
          className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-3 focus-visible:after:outline-foreground"
        >
          <T text={caseStudy.title} />
        </Link>
      </h3>
      <p className="text-foreground/70">
        <T text={caseStudy.summary} />
      </p>
      <p className="mt-auto font-mono text-xs text-foreground/70">
        {caseStudy.stack.join(" · ")}
      </p>
      {caseStudy.publicRepoUrl && (
        <OutboundLink
          href={caseStudy.publicRepoUrl}
          className="relative z-1 self-start py-1 text-sm underline underline-offset-4"
        >
          <T text={{ es: "Ver SDK en GitHub", en: "View SDK on GitHub" }} />
        </OutboundLink>
      )}
    </article>
  );
}
