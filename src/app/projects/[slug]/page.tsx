import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { T } from "@/components/LocaleProvider";
import { OutboundLink } from "@/components/OutboundLink";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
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
      <Link href="/#proyectos" className="text-sm hover:underline">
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

  const headingClass = "mb-3 text-xl font-semibold";

  return (
    <article className="mt-8 space-y-12">
      <header>
        <p className="text-sm text-foreground/70">
          <T text={caseStudy.domain.label} />
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">
          <T text={caseStudy.title} />
        </h1>
        <p className="mt-4 text-lg text-foreground/70">
          <T text={caseStudy.summary} />
        </p>
        <p className="mt-6 text-sm">
          {caseStudy.year} · <T text={caseStudy.status} />
        </p>
        <p className="mt-2 font-mono text-xs text-foreground/70">
          {caseStudy.stack.join(" · ")}
        </p>
      </header>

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

      <section>
        <h2 className={headingClass}>
          <T text={{ es: "Resultados", en: "Results" }} />
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          {caseStudy.results.map((result) => (
            <li key={result.es}>
              <T text={result} />
            </li>
          ))}
        </ul>
      </section>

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
                  className="break-words underline underline-offset-4"
                >
                  {link.label}
                </OutboundLink>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
