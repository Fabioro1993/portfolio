import { profile } from "@/data/profile";

const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** URL pública, usada para que los metadatos tengan enlaces absolutos. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000");

/** Imagen generada por src/app/opengraph-image.tsx. */
export const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${profile.name} — ${profile.hero.role.es}`,
};
