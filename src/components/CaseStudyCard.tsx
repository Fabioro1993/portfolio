import Link from "next/link";
import { T } from "@/components/LocaleProvider";
import type { CaseStudy } from "@/types/portfolio";

export function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <Link
      href={`/projects/${caseStudy.slug}`}
      className="flex h-full flex-col gap-3 rounded-lg border border-foreground/15 p-6 transition-colors hover:border-foreground/50"
    >
      <p className="text-xs text-foreground/70">
        <T text={caseStudy.domain.label} />
      </p>
      <h3 className="text-lg font-semibold">
        <T text={caseStudy.title} />
      </h3>
      <p className="text-foreground/70">
        <T text={caseStudy.summary} />
      </p>
      <p className="mt-auto font-mono text-xs text-foreground/70">
        {caseStudy.stack.join(" · ")}
      </p>
    </Link>
  );
}
