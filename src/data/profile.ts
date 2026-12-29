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
      en: "Web platforms, critical integrations, and",
    },
    headlineAccent: {
      es: "flujos de IA auditables.",
      en: "auditable AI workflows.",
    },
    intro: {
      es: "10 años construyendo APIs, interfaces en React/TypeScript y automatización en producción con Laravel, Java/Spring Boot y MySQL.",
      en: "10 years building APIs, React/TypeScript interfaces, and production automation across Laravel, Java/Spring Boot, and MySQL.",
    },
  },
  cvHref,
  metrics: [
    {
      value: { es: "10", en: "10" },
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
  experience: [
    {
      company: "TWGroup",
      role: {
        es: "Ingeniera Senior Full Stack y Líder Técnica",
        en: "Senior Full-Stack Engineer and Technical Lead",
      },
      location: { es: "Chile · Remoto", en: "Chile · Remote" },
      period: { es: "2022 – Actualidad", en: "2022 – Present" },
      highlights: [
        {
          es: "Liderazgo técnico y desarrollo de más de 15 sistemas para clientes de energía, salud, legal, educación, retail, distribución y construcción.",
          en: "Technical leadership and development of 15+ systems for clients in energy, health, legal, education, retail, distribution, and construction.",
        },
        {
          es: "Responsable de arquitectura, modelado de datos, revisión de pull requests, estimación y relación directa con clientes.",
          en: "Responsible for architecture, data modeling, pull request reviews, estimation, and direct client communication.",
        },
        {
          es: "Desarrollo desde cero de dos plataformas SaaS multi-tenant y de Susana, el producto de IA de la empresa.",
          en: "Built two multi-tenant SaaS platforms from scratch, along with Susana, the company's AI product.",
        },
      ],
      stack: ["Laravel", "React", "TypeScript", "Vue 3", "Java", "Spring Boot"],
    },
    {
      company: "Womenly",
      role: { es: "Desarrolladora Backend PHP", en: "PHP Backend Developer" },
      location: { es: "México · Remoto", en: "Mexico · Remote" },
      period: { es: "2021 – 2022", en: "2021 – 2022" },
      highlights: [
        {
          es: "API de pagos en línea con Stripe para tarjetas, Apple Pay y OXXO, con colas y correos transaccionales automatizados.",
          en: "Online payments API with Stripe for cards, Apple Pay, and OXXO, with queues and automated transactional email.",
        },
      ],
      stack: ["Laravel", "MySQL", "Redis", "Stripe API", "Laravel Horizon"],
    },
    {
      company: "Bufalinda",
      role: { es: "Desarrolladora Full Stack", en: "Full-Stack Developer" },
      location: { es: "Venezuela", en: "Venezuela" },
      period: { es: "2018 – 2021", en: "2018 – 2021" },
      highlights: [
        {
          es: "Sistema de control de inventario alineado a los estándares HACCP y sistema de control de asistencias, con acceso por roles mediante LDAP.",
          en: "Inventory control system aligned with HACCP standards and an attendance system, with role-based access through LDAP.",
        },
      ],
      stack: ["Laravel", "Livewire", "MySQL", "LDAP"],
    },
    {
      company: "PDVSA",
      role: { es: "Desarrolladora Full Stack", en: "Full-Stack Developer" },
      location: { es: "Venezuela", en: "Venezuela" },
      period: { es: "2016 – 2018", en: "2016 – 2018" },
      highlights: [
        {
          es: "Plataforma interna que centraliza las aplicaciones corporativas, con control de acceso por roles y autenticación LDAP.",
          en: "Internal platform that centralizes corporate applications, with role-based access control and LDAP authentication.",
        },
      ],
      stack: ["Laravel", "MySQL", "LDAP"],
    },
  ],
  about: [
    {
      es: "Soy ingeniera de sistemas, con un magíster en Informática Gerencial, y desarrollo aplicaciones web desde 2016. Empecé con sistemas internos y de inventario, seguí con pagos en línea y hoy construyo plataformas SaaS y productos con IA para sectores como energía, salud y educación.",
      en: "I am a systems engineer with a master's degree in Management Informatics, and I have been building web applications since 2016. I started with internal and inventory systems, moved on to online payments, and today I build SaaS platforms and AI products for sectors such as energy, health, and education.",
    },
    {
      es: "Participo en el proyecto completo: converso con el cliente, levanto requerimientos, modelo los datos, desarrollo backend y frontend, y reviso código. También asumo el liderazgo técnico de los proyectos. Conocer todo el recorrido me ayuda a decidir pensando en el producto y no solo en la implementación.",
      en: "I take part in the whole project: I talk with the client, gather requirements, model the data, build the backend and frontend, and review code. I also take on technical leadership. Knowing the full path helps me make decisions with the product in mind, not just the implementation.",
    },
  ],
  education: [
    {
      title: {
        es: "Magíster en Informática Gerencial",
        en: "MSc in Management Informatics",
      },
      institution: "Universidad de Oriente",
      period: "2018 – 2021",
    },
    {
      title: { es: "Ingeniería de Sistemas", en: "Systems Engineering degree" },
      institution: "Universidad de Oriente",
      period: "2010 – 2018",
    },
    {
      title: {
        es: "Scrum Foundation Professional Certificate",
        en: "Scrum Foundation Professional Certificate",
      },
      institution: "CertiProf",
      period: "2020",
    },
  ],
  philosophy: [
    {
      title: { es: "Trade-offs explícitos", en: "Explicit trade-offs" },
      description: {
        es: "Dejo claro qué se gana, qué se pierde y qué queda pendiente en cada decisión.",
        en: "I make clear what each decision gains, what it costs, and what is left open.",
      },
      example: {
        text: {
          es: "Si el sistema no reconoce la institución, rechaza la petición: un error visible antes que datos mezclados.",
          en: "If the system does not recognize the institution, it rejects the request: a visible error over mixed data.",
        },
        slug: "clinical-simulation-records",
      },
    },
    {
      title: { es: "Seguridad por defecto", en: "Secure by default" },
      description: {
        es: "Mínimo privilegio, idempotencia y auditoría desde el diseño.",
        en: "Least privilege, idempotency, and auditing from the design stage.",
      },
      example: {
        text: {
          es: "Susana solo tiene herramientas de lectura, y cada petición va firmada y se usa una sola vez.",
          en: "Susana only has read-only tools, and every request is signed and can be used only once.",
        },
        slug: "susana",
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
      example: {
        text: {
          es: "El sistema partió de prototipos y especificaciones escritas.",
          en: "The system started from prototypes and written specifications.",
        },
        slug: "medical-appointment-system",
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
