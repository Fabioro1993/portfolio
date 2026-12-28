import Link from "next/link";
import type { CSSProperties } from "react";
import { T } from "@/components/LocaleProvider";
import type { LocalizedText } from "@/types/portfolio";

const nodes: { y: number; title: LocalizedText; detail: LocalizedText }[] = [
  {
    y: 0,
    title: { es: "Susana · asistente de IA", en: "Susana · AI assistant" },
    detail: { es: "Gemini · Anthropic · OpenAI", en: "Gemini · Anthropic · OpenAI" },
  },
  {
    y: 156,
    title: { es: "Conector Laravel", en: "Laravel connector" },
    detail: {
      es: "verifica la firma · solo lectura",
      en: "verifies the signature · read-only",
    },
  },
  {
    y: 272,
    title: { es: "Base de datos del cliente", en: "Client database" },
    detail: { es: "sin acceso directo", en: "no direct access" },
  },
];

const NODE_HEIGHT = 64;

/** Tramos entre nodos: las peticiones bajan por la izquierda y los datos suben por la derecha. */
const gaps = [
  { from: 64, to: 156 },
  { from: 220, to: 272 },
];

/** Versión resumida del diagrama de Susana; el texto del pie explica el mismo flujo. */
export function HeroDiagram() {
  return (
    <figure className="rounded-2xl border border-border bg-surface p-5 shadow-lg shadow-foreground/5 sm:p-6">
      <svg
        viewBox="-1 -1 362 338"
        aria-hidden="true"
        className="h-auto w-full"
        textAnchor="middle"
      >
        {gaps.map(({ from, to }) => {
          const distance = {
            "--flow-distance": `${to - from - 8}px`,
          } as CSSProperties;

          return (
            <g key={from} strokeWidth={1.5}>
              <path d={`M50 ${from}V${to}`} className="stroke-accent/40" />
              <path
                d={`M310 ${from}V${to}`}
                className="stroke-(--domain-health)/40"
              />
              <circle
                cx={50}
                cy={from + 4}
                r={4}
                style={distance}
                className="flow-down fill-accent"
              />
              <circle
                cx={310}
                cy={to - 4}
                r={4}
                style={distance}
                className="flow-up fill-(--domain-health)"
              />
            </g>
          );
        })}

        <text x={180} y={102} className="fill-accent font-mono text-[13px] font-semibold">
          <T text={{ es: "↓ petición firmada", en: "↓ signed request" }} />
        </text>
        <text x={180} y={124} className="fill-foreground-muted font-mono text-[11px]">
          HMAC-SHA256 · ±60 s · nonce
        </text>
        <text
          x={180}
          y={250}
          className="fill-(--domain-health) font-mono text-[13px] font-semibold"
        >
          <T text={{ es: "resultados ↑", en: "results ↑" }} />
        </text>

        {nodes.map(({ y, title, detail }) => (
          <g key={y}>
            <rect
              y={y}
              width={360}
              height={NODE_HEIGHT}
              rx={10}
              className="fill-surface-muted stroke-border"
            />
            <text x={180} y={y + 28} className="fill-foreground text-[15px] font-semibold">
              <T text={title} />
            </text>
            <text x={180} y={y + 47} className="fill-foreground-muted text-[12px]">
              <T text={detail} />
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-4 text-sm text-foreground-muted">
        <T
          text={{
            es: "Susana consulta datos de negocio solo con peticiones firmadas.",
            en: "Susana queries business data only through signed requests.",
          }}
        />{" "}
        <Link
          href="/projects/susana"
          className="whitespace-nowrap font-medium text-accent hover:underline"
        >
          <T text={{ es: "Ver el caso", en: "View case study" }} />
          <span aria-hidden="true"> →</span>
        </Link>
      </figcaption>
    </figure>
  );
}
