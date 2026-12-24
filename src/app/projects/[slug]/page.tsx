import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { T } from "@/components/LocaleProvider";
import { MermaidDiagram } from "@/components/MermaidDiagram";
import { caseStudies, getCaseStudy } from "@/data/case-studies";

type Props = PageProps<"/projects/[slug]">;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) return {};

  return {
    title: caseStudy.title.es,
    description: caseStudy.summary.es,
  };
}

export default function ProjectPage({ params }: Props) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <Link href="/#proyectos" className="text-sm hover:underline">
        ← <T text={{ es: "Volver a proyectos", en: "Back to projects" }} />
      </Link>
      {/* params se lee dentro de Suspense para que el resto se pueda precargar. */}
      <Suspense fallback={<div className="min-h-screen" />}>
        <CaseStudyDetail params={params} />
      </Suspense>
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
        <h1 className="text-4xl font-semibold tracking-tight">
          <T text={caseStudy.title} />
        </h1>
        <p className="mt-4 text-lg text-foreground/70">
          <T text={caseStudy.summary} />
        </p>
        <p className="mt-6 text-sm">
          <T text={caseStudy.role} /> · {caseStudy.year}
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
          <MermaidDiagram chart={caseStudy.diagram} />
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
    </article>
  );
}
