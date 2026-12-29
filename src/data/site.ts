import { profile } from "@/data/profile";

/** Acepta el dominio con o sin protocolo: "midominio.com" pasa a "https://midominio.com". */
function toAbsoluteUrl(value: string | undefined) {
  const url = value?.trim();
  if (!url) return undefined;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

/** URL pública, usada para que los metadatos tengan enlaces absolutos. */
export const siteUrl =
  toAbsoluteUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
  toAbsoluteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  "http://localhost:3000";

/** Imagen generada por src/app/opengraph-image.tsx. */
export const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${profile.name} — ${profile.hero.role.es}`,
};
