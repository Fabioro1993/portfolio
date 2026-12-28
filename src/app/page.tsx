import Link from "next/link";
import { CaseStudyGrid } from "@/components/CaseStudyGrid";
import { HeroDiagram } from "@/components/HeroDiagram";
import { T } from "@/components/LocaleProvider";
import { OutboundLink } from "@/components/OutboundLink";
import { TechChips } from "@/components/TechChips";
import { getCaseStudy } from "@/data/case-studies";
import { profile } from "@/data/profile";

const sectionClass = "border-t border-border py-16";
const headingClass = "mb-8 text-3xl font-semibold tracking-tight";
const buttonClass =
  "rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors";

export default function Home() {
  return (
    <main className="hero-glow flex-1">
      <div className="mx-auto w-full max-w-6xl px-6">
        <section className="grid items-center gap-12 py-16 lg:grid-cols-[1.25fr_1fr] lg:py-24">
          <div>
            <p className="mb-4 font-mono text-sm font-medium text-accent">
              <T text={profile.hero.role} />
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              <T text={profile.hero.headline} />{" "}
              <span className="text-brand">
                <T text={profile.hero.headlineAccent} />
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-foreground-muted">
              <T text={profile.hero.intro} />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#proyectos"
                className={`${buttonClass} border-accent bg-accent text-background hover:bg-accent/90`}
              >
                <T text={{ es: "Ver proyectos", en: "View projects" }} />
              </a>
              <OutboundLink
                href={profile.cvHref}
                className={`${buttonClass} border-border bg-surface hover:border-accent hover:text-accent`}
              >
                <T text={{ es: "Descargar CV", en: "Download CV" }} />
              </OutboundLink>
            </div>
            <ul className="mt-10 grid max-w-lg grid-cols-3 gap-4 sm:gap-8">
              {profile.metrics.map((metric) => (
                <li key={metric.label.es}>
                  <span className="block text-3xl font-semibold tracking-tight">
                    <T text={metric.value} />
                  </span>{" "}
                  <span className="text-sm text-foreground-muted">
                    <T text={metric.label} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <HeroDiagram />
          </div>
        </section>

        <section id="proyectos" className={sectionClass}>
          <h2 className={headingClass}>
            <T text={{ es: "Proyectos destacados", en: "Featured projects" }} />
          </h2>
          <CaseStudyGrid />
        </section>

        <section id="experiencia" className={sectionClass}>
          <h2 className={headingClass}>
            <T text={{ es: "Experiencia", en: "Experience" }} />
          </h2>
          <ol className="space-y-10">
            {profile.experience.map((job) => (
              <li
                key={job.company}
                className="grid gap-x-8 gap-y-2 md:grid-cols-[12rem_1fr]"
              >
                <div className="text-sm text-foreground-muted">
                  <p className="font-mono font-medium text-accent">
                    <T text={job.period} />
                  </p>
                  <p className="mt-1">
                    <T text={job.location} />
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">
                    <T text={job.role} /> · {job.company}
                  </h3>
                  <ul className="mt-2 mb-4 max-w-3xl space-y-1.5 text-foreground-muted">
                    {job.highlights.map((highlight) => (
                      <li key={highlight.es}>
                        <T text={highlight} />
                      </li>
                    ))}
                  </ul>
                  <TechChips items={job.stack} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="sobre-mi" className={sectionClass}>
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className={headingClass}>
                <T text={{ es: "Sobre mí", en: "About me" }} />
              </h2>
              <div className="space-y-4 text-lg text-foreground-muted">
                {profile.about.map((paragraph) => (
                  <p key={paragraph.es}>
                    <T text={paragraph} />
                  </p>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <h3 className="mb-5 font-semibold">
                <T
                  text={{
                    es: "Formación y certificación",
                    en: "Education and certification",
                  }}
                />
              </h3>
              <ul className="space-y-5">
                {profile.education.map((item) => (
                  <li key={item.title.es}>
                    <p className="font-medium">
                      <T text={item.title} />
                    </p>
                    <p className="text-sm text-foreground-muted">
                      {item.institution} · {item.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3 className="mt-14 mb-6 text-xl font-semibold tracking-tight">
            <T text={{ es: "Cómo trabajo", en: "How I work" }} />
          </h3>
          <ul className="grid gap-8 md:grid-cols-3">
            {profile.philosophy.map((principle) => (
              <li
                key={principle.title.es}
                className="flex flex-col border-l-2 border-accent pl-5"
              >
                <h4 className="font-semibold">
                  <T text={principle.title} />
                </h4>
                <p className="mt-2 text-foreground-muted">
                  <T text={principle.description} />
                </p>
                <p className="mt-3 text-sm">
                  <T text={principle.example.text} />{" "}
                  <Link
                    href={`/projects/${principle.example.slug}`}
                    className="font-medium text-accent hover:underline"
                  >
                    <T text={{ es: "Ver", en: "See" }} />{" "}
                    <T text={getCaseStudy(principle.example.slug)!.title} />
                    <span aria-hidden="true"> →</span>
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="stack" className={sectionClass}>
          <h2 className={headingClass}>Stack</h2>
          <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {profile.stack.map((group) => (
              <div key={group.name.es}>
                <dt className="font-semibold">
                  <T text={group.name} />
                </dt>
                <dd className="mt-3">
                  <TechChips items={group.items} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="open-source" className={sectionClass}>
          <h2 className={headingClass}>Open source</h2>
          <ul className="space-y-6">
            {profile.openSourceProjects.map((project) => (
              <li key={project.href}>
                <OutboundLink
                  href={project.href}
                  className="font-mono font-semibold break-words text-accent underline underline-offset-4"
                >
                  {project.name}
                </OutboundLink>
                <p className="mt-2 max-w-2xl text-foreground-muted">
                  <T text={project.description} />
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="contacto"
          className="mb-16 rounded-2xl border border-border bg-accent-soft p-8 sm:p-12"
        >
          <h2 className="mb-3 text-3xl font-semibold tracking-tight">
            <T text={{ es: "Contacto", en: "Contact" }} />
          </h2>
          <p className="text-foreground-muted">
            <T text={profile.contact.message} />
          </p>
          <ul className="mt-6 flex flex-wrap gap-6">
            {profile.contact.links.map((link) => (
              <li key={link.label}>
                <OutboundLink href={link.href} className="font-medium text-accent underline underline-offset-4">
                  {link.label}
                </OutboundLink>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
