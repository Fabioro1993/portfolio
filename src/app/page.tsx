import { CaseStudyGrid } from "@/components/CaseStudyGrid";
import { HeroDiagram } from "@/components/HeroDiagram";
import { T } from "@/components/LocaleProvider";
import { OutboundLink } from "@/components/OutboundLink";
import { TechChips } from "@/components/TechChips";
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

        <section id="filosofia" className={sectionClass}>
          <h2 className={headingClass}>
            <T text={{ es: "Filosofía", en: "Philosophy" }} />
          </h2>
          <ul className="grid gap-8 sm:grid-cols-3">
            {profile.philosophy.map((principle) => (
              <li
                key={principle.title.es}
                className="border-l-2 border-accent pl-5"
              >
                <h3 className="font-semibold">
                  <T text={principle.title} />
                </h3>
                <p className="mt-2 text-foreground-muted">
                  <T text={principle.description} />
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
