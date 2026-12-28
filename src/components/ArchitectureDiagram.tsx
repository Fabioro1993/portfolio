"use client";

import Image from "next/image";
import { useState } from "react";
import { T, useLocale } from "@/components/LocaleProvider";
import type { Diagram, LocalizedText } from "@/types/portfolio";

interface Props {
  title: LocalizedText;
  diagram: Diagram;
}

/** Si el SVG no carga, queda solo la descripción, que explica el mismo flujo. */
export function ArchitectureDiagram({ title, diagram }: Props) {
  const { locale } = useLocale();
  const src = diagram.src[locale];
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  return (
    <figure>
      {failedSrc !== src && (
        <Image
          key={src}
          // La imagen puede fallar antes de hidratar, cuando onError aún no existe.
          ref={(img) => {
            if (img?.complete && img.naturalWidth === 0) setFailedSrc(src);
          }}
          src={src}
          alt={
            locale === "es"
              ? `Diagrama de arquitectura de ${title.es}`
              : `${title.en} architecture diagram`
          }
          width={diagram.width}
          height={diagram.height}
          onError={() => setFailedSrc(src)}
          // El SVG no hereda el tema de la página, así que en oscuro va sobre un panel claro.
          className="mx-auto mb-4 h-auto w-full max-w-md dark:rounded-xl dark:bg-[#fdf8f0] dark:p-4"
        />
      )}
      <figcaption className="text-sm text-foreground-muted">
        <T text={diagram.description} />
      </figcaption>
    </figure>
  );
}
