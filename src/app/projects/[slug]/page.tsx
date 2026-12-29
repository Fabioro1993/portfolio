import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { T } from "@/components/LocaleProvider";
import { LocalizedDocumentTitle } from "@/components/LocalizedDocumentTitle";
import { OutboundLink } from "@/components/OutboundLink";
import { ProjectIllustration } from "@/components/ProjectIllustration";
import { ProjectPreview } from "@/components/ProjectPreview";
import { TechChips } from "@/components/TechChips";
import { caseStudies, getCaseStudy, getNextCaseStudy } from "@/data/case-studies";
import { ogImage } from "@/data/site";

type Props = PageProps<"/projects/[slug]">;

// Los slugs que no están en generateStaticParams responden 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) return {};

  return {
    title: caseStudy.title.es,
    description: caseStudy.summary.es,
    openGraph: {
      type: "article",
      title: caseStudy.title.es,
      description: caseStudy.summary.es,
      images: [ogImage],
    },
  };
}

export default function ProjectPage({ params }: Props) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <Link href="/#proyectos" className="text-sm text-accent hover:underline">
        <span aria-hidden="true">← </span>
        <T text={{ es: "Volver a proyectos", en: "Back to projects" }} />
      </Link>
      <CaseStudyDetail params={params} />
    </main>
  );
}

async function CaseStudyDetail({ params }: Pick<Props, "params">) {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) notFound();

  const nextCaseStudy = getNextCaseStudy(caseStudy.slug);
  const headingClass = "mb-3 text-xl font-semibold";

  return (
    <article data-domain={caseStudy.domain.id} className="mt-8 space-y-12">
      <LocalizedDocumentTitle title={caseStudy.title} />
      <header>
        <div className="flex flex-col-reverse items-start justify-between gap-6 sm:flex-row">
          <div>
            <p className="font-mono text-sm font-medium text-domain">
              <T text={caseStudy.domain.label} />
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight">
              <T text={caseStudy.title} />
            </h1>
            <p className="mt-4 text-lg text-foreground-muted">
              <T text={caseStudy.summary} />
            </p>
          </div>
          {caseStudy.illustration && (
            <ProjectIllustration
              illustration={caseStudy.illustration}
              className="size-28 sm:size-40"
            />
          )}
        </div>
        <p className="mt-6 text-sm">
          {caseStudy.year} · <T text={caseStudy.status} />
        </p>
        <div className="mt-4">
          <TechChips items={caseStudy.stack} />
        </div>
      </header>

      <section className="rounded-2xl border border-domain/30 bg-domain/5 p-6 sm:p-8">
        <h2 className={headingClass}>
          <T text={{ es: "Resultados", en: "Results" }} />
        </h2>
        <ul className="space-y-3 text-lg">
          {caseStudy.results.map((result) => (
            <li key={result.es} className="flex gap-3">
              <span aria-hidden="true" className="font-semibold text-domain">
                ✓
              </span>
              <span>
                <T text={result} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      <ProjectPreview slug={caseStudy.slug} />

      <section>
        <h2 className={headingClass}>
          <T text={{ es: "Problema", en: "Problem" }} />
        </h2>
        <p>
          <T text={caseStudy.problem} />
        </p>
      </section>

      <section>
        <h2 className={headingClass}>
          <T text={{ es: "Mi rol", en: "My role" }} />
        </h2>
        <p>
          <T text={caseStudy.role} />
        </p>
      </section>

      <section>
        <h2 className={headingClass}>
          <T text={{ es: "Solución", en: "Solution" }} />
        </h2>
        <p>
          <T text={caseStudy.solution} />
        </p>
      </section>

      {caseStudy.diagram && (
        <section>
          <h2 className={headingClass}>
            <T text={{ es: "Arquitectura", en: "Architecture" }} />
          </h2>
          <ArchitectureDiagram
            title={caseStudy.title}
            diagram={caseStudy.diagram}
          />
        </section>
      )}

      {caseStudy.links && (
        <section>
          <h2 className={headingClass}>
            <T text={{ es: "Enlaces", en: "Links" }} />
          </h2>
          <ul className="space-y-2">
            {caseStudy.links.map((link) => (
              <li key={link.href}>
                <OutboundLink
                  href={link.href}
                  className="break-words text-accent underline underline-offset-4"
                >
                  {link.label}
                </OutboundLink>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div
        data-domain={nextCaseStudy.domain.id}
        className="border-t border-border pt-8"
      >
        <Link
          href={`/projects/${nextCaseStudy.slug}`}
          className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface p-6 transition-colors hover:border-domain"
        >
          <span>
            <span className="block text-sm text-foreground-muted">
              <T text={{ es: "Siguiente caso", en: "Next case study" }} />
            </span>
            <span className="block text-xl font-semibold">
              <T text={nextCaseStudy.title} />
            </span>
          </span>
          <span
            aria-hidden="true"
            className="text-2xl text-domain transition-transform motion-safe:group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
