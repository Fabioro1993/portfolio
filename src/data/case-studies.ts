import type { CaseStudy, Domain } from "@/types/portfolio";

const operationsIntegrations: Domain = {
  id: "operations-integrations",
  label: {
    es: "Operaciones e Integraciones",
    en: "Operations & Integrations",
  },
};
const aiSecurity: Domain = {
  id: "ai-security",
  label: { es: "IA y Seguridad", en: "AI & Security" },
};
const healthtechMultitenant: Domain = {
  id: "healthtech-multitenant",
  label: {
    es: "Institutos, Salud y Multi-Tenant",
    en: "Institutes, HealthTech & Multi-Tenant",
  },
};

/** Orden de los botones del filtro en la portada. */
export const domains: Domain[] = [
  operationsIntegrations,
  aiSecurity,
  healthtechMultitenant,
];

const sdkRepoUrl =
  "https://github.com/Fabioro1993/laravel-signed-tool-connector";

export const caseStudies: CaseStudy[] = [
  {
    slug: "energy",
    domain: operationsIntegrations,
    title: { es: "Energía", en: "Energy" },
    summary: {
      es: "Vista unificada por rol de los datos operativos de centrales eléctricas en Chile.",
      en: "A unified, role-based view of operational data from power plants in Chile.",
    },
    highlight: {
      value: { es: "~14 h", en: "~14 h" },
      label: {
        es: "de trabajo manual ahorradas por semana (estimado)",
        en: "of manual work saved per week (estimated)",
      },
    },
    featured: true,
    role: {
      es: "Desarrolladora Full-Stack en un equipo de 4. Responsable de principio a fin de barras, barras CEN, bitácora digital e instrucciones CDC, con foco adicional en centrales, carga intradiaria, RBAC, Pest y Cypress.",
      en: "Full-Stack Developer on a team of 4. End-to-end owner of busbars, CEN busbars, the digital logbook, and CDC instructions, with additional focus on power plants, intraday loading, RBAC, Pest, and Cypress.",
    },
    year: "2025–2026",
    status: {
      es: "En producción · Repositorio privado",
      en: "In production · Private repository",
    },
    stack: [
      "PHP 8.3",
      "Laravel 12",
      "React 18",
      "Vite 5",
      "Queues & Scheduler",
      "Pest",
      "Cypress",
    ],
    problem: {
      es: "Los datos operativos de las centrales estaban fragmentados entre las APIs del CEN (Coordinador Eléctrico Nacional), Excels diarios y correos, sin una vista unificada por rol.",
      en: "Power plant operational data was scattered across the APIs of the CEN (Chile's national grid coordinator), daily Excel files, and emails, with no unified view per role.",
    },
    solution: {
      es: "API modular en Laravel 12 y SPA en React 18/Vite 5, con colas, scheduler y reprocesamiento intradiario por columna afectada y columna ancla.",
      en: "A modular Laravel 12 API and a React 18/Vite 5 SPA, with queues, a scheduler, and intraday reprocessing by affected column and anchor column.",
    },
    results: [
      {
        es: "En producción, con unos 15 usuarios operativos diarios.",
        en: "In production, with around 15 daily operational users.",
      },
      {
        es: "Ahorro estimado de unas 14 horas semanales de trabajo manual.",
        en: "An estimated 14 hours of manual work saved per week.",
      },
    ],
    diagram: {
      src: {
        es: "/diagrams/es/energy.svg",
        en: "/diagrams/en/energy.svg",
      },
      width: 360,
      height: 428,
      description: {
        es: "Los datos del CEN entran por tareas programadas y los Excels PGR/PO por una cola que reprocesa solo las columnas que cambian. Todo queda en MySQL y llega por la API a una vista según el rol.",
        en: "CEN data enters through scheduled jobs, and PGR/PO Excel files through a queue that reprocesses only the columns that change. Everything is stored in MySQL and reaches a role-based view through the API.",
      },
    },
  },
  {
    slug: "orders-backoffice",
    domain: operationsIntegrations,
    title: { es: "Backoffice de Órdenes", en: "Orders Backoffice" },
    summary: {
      es: "Plataforma interna para arriendo, venta y reparación de equipos de radiocomunicación, integrada con Softland ERP.",
      en: "Internal platform for renting, selling, and repairing radio communication equipment, integrated with Softland ERP.",
    },
    highlight: {
      value: { es: "Solicitud → factura", en: "Request → invoice" },
      label: {
        es: "con trazabilidad completa, en producción",
        en: "fully traceable, in production",
      },
    },
    role: {
      es: "Desarrolladora Full-Stack desde noviembre de 2024. Autora principal del cálculo de arriendo, los flujos de requerimientos y aprobaciones, inventario, reportes/CLI y pruebas.",
      en: "Full-Stack Developer since November 2024. Main author of the rental calculation, request and approval flows, inventory, reports/CLI, and tests.",
    },
    year: "2024–2026",
    status: {
      es: "En producción · Repositorio privado",
      en: "In production · Private repository",
    },
    stack: [
      "Laravel",
      "Softland ERP",
      "Queues",
      "Azure SSO (Laravel Socialite)",
      "RBAC",
      "Automated Tests",
    ],
    problem: {
      es: "El arriendo, la venta, la reparación y la trazabilidad por serie de los equipos se gestionaban de forma dispersa y desconectada de Softland ERP.",
      en: "Equipment rental, sales, repairs, and serial-number traceability were handled in scattered ways, disconnected from Softland ERP.",
    },
    solution: {
      es: "Plataforma en Laravel con servicios, mappers y estrategias para Softland, webhooks, facturación en cola, Azure SSO y un motor de prorrateo UF/CLP por días facturables.",
      en: "A Laravel platform with services, mappers, and strategies for Softland, webhooks, queued invoicing, Azure SSO, and a proration engine based on billable days for UF (Chile's inflation-indexed unit) and CLP.",
    },
    results: [
      {
        es: "En producción, con trazabilidad desde el requerimiento hasta la factura en Softland.",
        en: "In production, with traceability from the initial request to the Softland invoice.",
      },
      {
        es: "Prorrateo de arriendos en UF y CLP calculado automáticamente por días facturables.",
        en: "Rental proration in UF and CLP calculated automatically by billable days.",
      },
    ],
    diagram: {
      src: {
        es: "/diagrams/es/orders-backoffice.svg",
        en: "/diagrams/en/orders-backoffice.svg",
      },
      width: 360,
      height: 412,
      description: {
        es: "El backoffice calcula el prorrateo del arriendo por días facturables y emite las facturas por cola a Softland. La capa de integración también recibe cambios desde Softland por webhooks.",
        en: "The backoffice prorates rentals by billable days and issues invoices to Softland through a queue. The integration layer also receives changes from Softland through webhooks.",
      },
    },
  },
  {
    slug: "susana",
    domain: aiSecurity,
    title: { es: "Susana", en: "Susana" },
    summary: {
      es: "Copiloto multi-LLM que consulta datos de negocio con herramientas de solo lectura y peticiones firmadas.",
      en: "Multi-LLM copilot that queries business data through read-only tools and signed requests.",
    },
    highlight: {
      value: { es: "~300", en: "~300" },
      label: {
        es: "pruebas automatizadas entre el núcleo y el SDK",
        en: "automated tests across the core and the SDK",
      },
    },
    illustration: {
      src: "/images/susana-portrait.webp",
      alt: {
        es: "Ilustración de Susana, una gatita calicó con una placa con su nombre",
        en: "Illustration of Susana, a calico cat wearing a name tag",
      },
    },
    featured: true,
    role: {
      es: "Arquitecta y única desarrolladora de susana_chat y laravel-signed-tool-connector.",
      en: "Architect and sole developer of susana_chat and laravel-signed-tool-connector.",
    },
    year: "2025–2026",
    status: {
      es: "En producción · Núcleo privado, SDK público",
      en: "In production · Private core, public SDK",
    },
    stack: [
      "PHP (SDK 7.2+)",
      "Laravel",
      "Multi-LLM",
      "Streaming",
      "HMAC-SHA256",
      "Automated Tests",
    ],
    problem: {
      es: "Las consultas operativas y las recomendaciones de productos requerían SQL o acceso directo a las bases de datos de los clientes.",
      en: "Operational queries and product recommendations required SQL or direct access to client databases.",
    },
    solution: {
      es: "Copiloto con una interfaz LlmClient común para Gemini, Anthropic y OpenAI, y fallback seguro en streaming. Un paquete Laravel lo conecta a cada aplicación con herramientas de solo lectura y firma HMAC-SHA256 (ventana de ±60 s y nonce de un solo uso), compatible desde PHP 7.2.",
      en: "A copilot with a common LlmClient interface for Gemini, Anthropic, and OpenAI, and safe streaming fallback. A Laravel package connects it to each application through read-only tools and HMAC-SHA256 signatures (±60 s window and single-use nonce), compatible with PHP 7.2 and up.",
    },
    results: [
      {
        es: "En producción, incluida la recomendación de productos por comuna en una tienda online.",
        en: "In production, including product recommendations by comuna (municipality) in an online store.",
      },
      {
        es: "Unas 300 pruebas automatizadas entre ambos repositorios.",
        en: "Around 300 automated tests across both repositories.",
      },
    ],
    links: [
      {
        label: "laravel-signed-tool-connector (GitHub)",
        href: sdkRepoUrl,
      },
    ],
    publicRepoUrl: sdkRepoUrl,
    diagram: {
      src: {
        es: "/diagrams/es/susana.svg",
        en: "/diagrams/en/susana.svg",
      },
      width: 360,
      height: 450,
      description: {
        es: "Susana usa los proveedores de LLM configurados y consulta los datos del cliente solo mediante peticiones firmadas a herramientas de solo lectura. El widget abre el chat con un token de vida corta que firma el conector.",
        en: "Susana uses the configured LLM providers and queries client data only through signed requests to read-only tools. The widget opens the chat with a short-lived token signed by the connector.",
      },
    },
  },
  {
    slug: "legal-services",
    domain: aiSecurity,
    title: { es: "Servicios Legales", en: "Legal Services" },
    summary: {
      es: "Alta automática de clientes, contratos y casos a partir del pago, con auditoría y protección ante duplicados.",
      en: "Automatic client, contract, and case creation from payment, with auditing and duplicate protection.",
    },
    highlight: {
      value: { es: "Pago → caso", en: "Payment → case" },
      label: {
        es: "automatizado y sin duplicados, en producción",
        en: "automated without duplicates, in production",
      },
    },
    role: {
      es: "Desarrolladora Full-Stack incorporada a un equipo existente. Trabajé en pagos y casos, asignación por materia, oficina y carga, formulario público, checklist, auditoría, 2FA, conciliación y facturación electrónica.",
      en: "Full-Stack Developer who joined an existing team. I worked on payments and cases, assignment by practice area, office, and workload, the public form, checklists, auditing, 2FA, reconciliation, and electronic invoicing.",
    },
    year: "2025–2026",
    status: {
      es: "En producción · Repositorio privado",
      en: "In production · Private repository",
    },
    stack: [
      "Laravel",
      "Laravel Auditing",
      "WooCommerce Webhooks",
      "Webpay Plus REST API",
      "2FA",
      "RUT Pseudonymization",
      "Automated Tests",
    ],
    problem: {
      es: "Tras cada pago, los clientes, contratos y casos se creaban a mano, con auditoría limitada y riesgo de duplicados por reintentos de webhooks.",
      en: "After each payment, clients, contracts, and cases were created by hand, with limited auditing and a risk of duplicates from webhook retries.",
    },
    solution: {
      es: "Webhook de WooCommerce idempotente (huella SHA-256, restricciones únicas y persistencia parcial reintentable), Webpay Plus REST con conversión de UF a CLP, ampliación de Laravel Auditing con 24 meses de retención, 2FA y seudonimización de RUT.",
      en: "An idempotent WooCommerce webhook (SHA-256 fingerprint, unique constraints, and retryable partial persistence), Webpay Plus REST with UF-to-CLP conversion, extended Laravel Auditing with 24-month retention, 2FA, and pseudonymization of RUTs (Chilean tax IDs).",
    },
    results: [
      {
        es: "En producción, con el flujo de pago a cliente, contrato, casos y abogado automatizado.",
        en: "In production, with the flow from payment to client, contract, cases, and lawyer automated.",
      },
      {
        es: "Pruebas de duplicados y de payloads incompletos.",
        en: "Tests covering duplicates and incomplete payloads.",
      },
    ],
    diagram: {
      src: {
        es: "/diagrams/es/legal-services.svg",
        en: "/diagrams/en/legal-services.svg",
      },
      width: 360,
      height: 412,
      description: {
        es: "El pago en WooCommerce genera el cliente, el contrato y los casos sin duplicados, y luego se asigna el abogado. Webpay Plus cobra las cuotas de contratos existentes. Los cambios en casos y pagos quedan auditados.",
        en: "A WooCommerce payment creates the client, contract, and cases without duplicates, and a lawyer is then assigned. Webpay Plus collects installments on existing contracts. Changes to cases and payments are audited.",
      },
    },
  },
  {
    slug: "clinical-simulation-records",
    domain: healthtechMultitenant,
    title: {
      es: "Fichas Clínicas de Simulación",
      en: "Clinical Simulation Records",
    },
    summary: {
      es: "Registro y evaluación de prácticas clínicas con pacientes simulados, con una base de datos separada para cada institución de salud.",
      en: "Recording and assessment of clinical training sessions with simulated patients, with a separate database for each health institution.",
    },
    highlight: {
      value: { es: "~1.290", en: "~1,290" },
      label: {
        es: "pruebas de backend del equipo · demo técnica",
        en: "backend tests by the team · technical demo",
      },
    },
    role: {
      es: "Desarrolladora Full-Stack en equipo. Hice la base multi-tenant, 2FA por correo, RBAC, CSV, auditoría, rúbricas, UI, pruebas con Testcontainers y Vitest, y 13 pruebas E2E en Playwright.",
      en: "Full-Stack Developer on a team. I built the multi-tenant foundation, email 2FA, RBAC, CSV, auditing, rubrics, UI, Testcontainers and Vitest tests, and 13 Playwright E2E tests.",
    },
    year: "2026",
    status: {
      es: "Demo técnica de licitación, sin producción ni piloto · Repositorio privado",
      en: "Technical demo for a tender, no production or pilot use · Private repository",
    },
    stack: [
      "Java 25",
      "Spring Boot 4",
      "MySQL",
      "Flyway",
      "React 19",
      "TypeScript 6",
      "Testcontainers",
      "Vitest",
      "Playwright",
      "Google Cloud Run",
    ],
    problem: {
      es: "Las prácticas con pacientes simulados en Odontología y Salud debían registrarse, supervisarse y evaluarse con aislamiento estricto entre instituciones.",
      en: "Simulated-patient practice in dentistry and health programs had to be recorded, supervised, and assessed with strict isolation between institutions.",
    },
    solution: {
      es: "Arquitectura database-per-tenant en MySQL con Flyway (más de 30 migraciones y triggers que hacen inmutable la auditoría). El tenant se resuelve por subdominio, con bloqueo por tenant, y si la resolución falla no se recurre a la base central.",
      en: "A database-per-tenant architecture on MySQL with Flyway (30+ migrations and triggers that keep the audit log immutable). The tenant is resolved by subdomain, with per-tenant blocking, and a failed resolution never falls back to the central database.",
    },
    results: [
      {
        es: "Demo técnica de licitación en diciembre de 2026.",
        en: "Technical demo for a tender in December 2026.",
      },
      {
        es: "Unas 1.290 pruebas de backend, escritas por el equipo.",
        en: "Around 1,290 backend tests, written by the team.",
      },
      {
        es: "Deploy automático a Cloud Run con gates.",
        en: "Automated, gated deployment to Cloud Run.",
      },
    ],
    diagram: {
      src: {
        es: "/diagrams/es/clinical-simulation-records.svg",
        en: "/diagrams/en/clinical-simulation-records.svg",
      },
      width: 360,
      height: 356,
      description: {
        es: "El subdominio determina la institución y cada una usa su propia base de datos; si no se reconoce, la petición no pasa a la base central.",
        en: "The subdomain determines the institution, and each one uses its own database; if it is not recognized, the request never reaches the central database.",
      },
    },
  },
  {
    slug: "medical-appointment-system",
    // Mismo dominio (filtro y color), pero este caso no es para institutos.
    domain: {
      ...healthtechMultitenant,
      label: { es: "Salud y Multi-Tenant", en: "HealthTech & Multi-Tenant" },
    },
    title: {
      es: "Sistema de Citas Médicas",
      en: "Medical Appointment System",
    },
    summary: {
      es: "Agenda médica y reserva en línea con acceso a fichas condicionado a la relación asistencial.",
      en: "Medical scheduling and online booking, with record access tied to the care relationship.",
    },
    highlight: {
      value: { es: "236", en: "236" },
      label: {
        es: "pruebas aprobadas · preproducción",
        en: "tests passing · pre-production",
      },
    },
    role: {
      es: "Única desarrolladora Full-Stack. Creé los prototipos y las especificaciones, desarrollé el sistema con apoyo de un agente de IA y tomé las decisiones finales.",
      en: "Sole Full-Stack Developer. I created the prototypes and specifications, developed the system with the support of an AI agent, and made the final decisions.",
    },
    year: "2026",
    status: {
      es: "Demo / preproducción · Repositorio privado",
      en: "Demo / pre-production · Private repository",
    },
    stack: [
      "PHP 8.3",
      "Laravel 13",
      "Backpack 7",
      "MySQL 8",
      "Pest 4",
      "Playwright",
    ],
    problem: {
      es: "Había que reemplazar un sistema clínico heredado, con un control de acceso a fichas más granular y una agenda que evitara el solapamiento de citas.",
      en: "A legacy clinical system had to be replaced, with more granular access control for patient records and scheduling that prevents overlapping appointments.",
    },
    solution: {
      es: "Agenda, reserva en línea, solicitudes ARCO (derechos sobre datos personales) sin cuenta, cifrado de narrativas clínicas, auditoría de lecturas y bloqueo con revalidación para evitar choques de citas. El acceso a fichas depende de la relación asistencial, sin excepción para superadministradores.",
      en: "Scheduling, online booking, ARCO (personal data rights) requests without an account, encrypted clinical narratives, read auditing, and locking with revalidation to prevent appointment conflicts. Record access depends on the care relationship, with no superadmin bypass.",
    },
    results: [
      {
        es: "236 pruebas aprobadas al 19 de octubre de 2026, 5 de ellas en navegador.",
        en: "236 tests passing as of October 19, 2026, 5 of them in the browser.",
      },
    ],
    diagram: {
      src: {
        es: "/diagrams/es/medical-appointment-system.svg",
        en: "/diagrams/en/medical-appointment-system.svg",
      },
      width: 360,
      height: 286,
      description: {
        es: "Las reservas bloquean la agenda del médico y revalidan la hora; el acceso a fichas exige permiso y relación asistencial, y cada lectura queda auditada.",
        en: "Bookings lock the doctor's schedule and revalidate the time slot; record access requires permission and a care relationship, and every read is audited.",
      },
    },
  },
];

/** Orden de la portada: destacados primero; sort es estable y conserva el orden del arreglo. */
export const orderedCaseStudies = [...caseStudies].sort(
  (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
);

/** Caso que sigue en el orden de la portada; tras el último vuelve al primero. */
export function getNextCaseStudy(slug: string): CaseStudy {
  const index = orderedCaseStudies.findIndex(
    (caseStudy) => caseStudy.slug === slug,
  );
  return orderedCaseStudies[(index + 1) % orderedCaseStudies.length];
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}
