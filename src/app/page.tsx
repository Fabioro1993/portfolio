import { CaseStudyGrid } from "@/components/CaseStudyGrid";
import { T } from "@/components/LocaleProvider";
import { OutboundLink } from "@/components/OutboundLink";
import { profile } from "@/data/profile";

const sectionClass = "scroll-mt-28 border-t border-foreground/10 py-16";
const headingClass = "mb-8 text-2xl font-semibold tracking-tight";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6">
      <section className="py-24">
        <p className="mb-4 font-mono text-sm text-foreground/70">
          <T text={profile.hero.role} />
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          <T text={profile.hero.headline} />
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-foreground/70">
          <T text={profile.hero.intro} />
        </p>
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
            <li key={principle.title.es}>
              <h3 className="font-semibold">
                <T text={principle.title} />
              </h3>
              <p className="mt-2 text-foreground/70">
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
              <dd className="mt-2 text-foreground/70">
                {group.items.join(", ")}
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
                className="font-mono font-semibold break-words underline underline-offset-4"
              >
                {project.name}
              </OutboundLink>
              <p className="mt-2 max-w-2xl text-foreground/70">
                <T text={project.description} />
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="contacto" className={sectionClass}>
        <h2 className={headingClass}>
          <T text={{ es: "Contacto", en: "Contact" }} />
        </h2>
        <p className="text-foreground/70">
          <T text={profile.contact.message} />
        </p>
        <ul className="mt-6 flex flex-wrap gap-6">
          {profile.contact.links.map((link) => (
            <li key={link.label}>
              <OutboundLink href={link.href} className="underline underline-offset-4">
                {link.label}
              </OutboundLink>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
