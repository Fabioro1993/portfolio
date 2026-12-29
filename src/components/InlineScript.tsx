"use client";

/**
 * Script en línea que se ejecuta al leer el HTML del servidor, antes de pintar.
 * En el navegador React no ejecuta los <script> que renderiza y avisa en consola,
 * así que ahí se marca como texto. Ver la guía "Preventing Flash" de Next.js.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
