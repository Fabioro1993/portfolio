import type { Profile } from "@/types/portfolio";

// El archivo está en public/ con este mismo nombre.
const cvHref = "/CV%20-%20Fabiana%20Orozco%20FullStack-v4.pdf";

export const profile: Profile = {
  name: "Fabiana Orozco",
  hero: {
    role: {
      es: "Ingeniera Full-Stack Senior · Remoto",
      en: "Senior Full-Stack Engineer · Remote",
    },
    headline: {
      es: "Plataformas web, integraciones críticas y",
      en: "High-accountability web platforms, integrations, and",
    },
    headlineAccent: {
      es: "flujos de IA auditables.",
      en: "auditable AI workflows.",
    },
    intro: {
      es: "Más de 8 años construyendo APIs, interfaces en React/TypeScript y automatización en producción con Laravel, Java/Spring Boot y MySQL.",
      en: "8+ years building APIs, React/TypeScript interfaces, and production automation across Laravel, Java/Spring Boot, and MySQL.",
    },
  },
  cvHref,
  metrics: [
    {
      value: { es: "8+", en: "8+" },
      label: { es: "años de experiencia", en: "years of experience" },
    },
    {
      value: { es: "10+", en: "10+" },
      label: { es: "proyectos en producción", en: "projects in production" },
    },
    {
      value: { es: "1", en: "1" },
      label: { es: "SDK open source", en: "open source SDK" },
    },
  ],
  philosophy: [
    {
      title: { es: "Trade-offs explícitos", en: "Explicit trade-offs" },
      description: {
        es: "Dejo claro qué se gana, qué se pierde y qué queda pendiente en cada decisión.",
        en: "I make clear what each decision gains, what it costs, and what is left open.",
      },
    },
    {
      title: { es: "Seguridad por defecto", en: "Secure by default" },
      description: {
        es: "Mínimo privilegio, idempotencia y auditoría desde el diseño.",
        en: "Least privilege, idempotency, and auditing from the design stage.",
      },
    },
    {
      title: {
        es: "Ejecución asíncrona remota",
        en: "Remote, asynchronous execution",
      },
      description: {
        es: "Trabajo en remoto con contexto y decisiones por escrito, para avanzar sin depender de reuniones.",
        en: "I work remotely with written context and decisions, so progress does not depend on meetings.",
      },
    },
  ],
  stack: [
    {
      name: { es: "Backend & APIs", en: "Backend & APIs" },
      items: ["PHP", "Laravel", "Java", "Spring Boot"],
    },
    {
      name: { es: "Frontend & UI", en: "Frontend & UI" },
      items: ["React", "TypeScript", "Vite"],
    },
    {
      name: { es: "Datos & Colas", en: "Data & Queues" },
      items: ["MySQL", "Flyway", "Laravel Queues & Scheduler"],
    },
    {
      name: { es: "Seguridad & QA", en: "Security & QA" },
      items: [
        "RBAC",
        "2FA",
        "HMAC-SHA256",
        "Pest",
        "Cypress",
        "Playwright",
        "Vitest",
        "Testcontainers",
      ],
    },
  ],
  openSourceProjects: [
    {
      name: "laravel-signed-tool-connector",
      description: {
        es: "Paquete Laravel que permite a un asistente de IA externo consultar una aplicación mediante herramientas de solo lectura y peticiones firmadas con HMAC-SHA256.",
        en: "Laravel package that lets an external AI assistant query an application through read-only tools and HMAC-SHA256-signed requests.",
      },
      href: "https://github.com/Fabioro1993/laravel-signed-tool-connector",
    },
  ],
  contact: {
    message: {
      es: "¿Quieres conversar sobre un proyecto o una oportunidad remota? Encuéntrame aquí:",
      en: "Want to talk about a project or a remote opportunity? Find me here:",
    },
    links: [
      { label: "Email", href: "mailto:sfabi268@gmail.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ofabiana/" },
      { label: "GitHub", href: "https://github.com/Fabioro1993" },
      {
        label: "CV (PDF)",
        href: cvHref,
      },
    ],
  },
};
