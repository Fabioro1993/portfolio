import type { ReactNode } from "react";
import { T } from "@/components/LocaleProvider";
import type { LocalizedText } from "@/types/portfolio";

interface Preview {
  screen: ReactNode;
  caption: LocalizedText;
}

const energyTabs: LocalizedText[] = [
  { es: "Centrales", en: "Power plants" },
  { es: "Barras", en: "Busbars" },
  { es: "Bitácora", en: "Logbook" },
  { es: "Instrucciones CDC", en: "CDC instructions" },
];

/** Alturas en porcentaje de una curva diaria ficticia. */
const energyBars = [
  34, 30, 28, 27, 30, 38, 48, 58, 66, 72, 76, 80, 82, 78, 74, 70, 72, 80, 92,
  96, 88, 72, 54, 42,
];

const energyRows = [
  { name: "Central A", value: "82 MW", share: 82 },
  { name: "Central B", value: "57 MW", share: 57 },
  { name: "Central C", value: "31 MW", share: 31 },
];

function EnergyScreen() {
  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-wrap gap-2 text-xs">
        {energyTabs.map((tab, index) => (
          <span
            key={tab.es}
            className={`rounded-md px-2.5 py-1 ${
              index === 0
                ? "bg-domain/15 font-medium text-domain"
                : "text-foreground-muted"
            }`}
          >
            <T text={tab} />
          </span>
        ))}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-border p-4">
          <p className="text-xs text-foreground-muted">
            <T text={{ es: "Generación por hora", en: "Hourly generation" }} />
          </p>
          <div className="mt-3 flex h-28 items-end gap-1">
            {energyBars.map((height, hour) => (
              <span
                key={hour}
                style={{ height: `${height}%` }}
                className="flex-1 rounded-t-sm bg-domain/70"
              />
            ))}
          </div>
        </div>
        <div className="space-y-4 rounded-lg border border-border p-4 text-xs">
          {energyRows.map((row) => (
            <div key={row.name}>
              <p className="flex justify-between">
                <span>{row.name}</span>
                <span className="font-mono text-foreground-muted">
                  {row.value}
                </span>
              </p>
              <div className="mt-1.5 h-1.5 rounded-full bg-surface-muted">
                <div
                  style={{ width: `${row.share}%` }}
                  className="h-full rounded-full bg-domain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const susanaRows = [
  { name: { es: "Producto A", en: "Product A" }, value: 320, share: 100 },
  { name: { es: "Producto B", en: "Product B" }, value: 214, share: 67 },
  { name: { es: "Producto C", en: "Product C" }, value: 158, share: 49 },
];

function SusanaScreen() {
  return (
    <div className="space-y-4 p-4 text-sm sm:p-6">
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-domain px-4 py-2.5 text-background">
        <T
          text={{
            es: "¿Cuáles fueron los productos más vendidos este mes?",
            en: "What were this month's best-selling products?",
          }}
        />
      </p>
      <p className="font-mono text-xs text-foreground-muted">
        <span className="text-domain">✓</span>{" "}
        <T
          text={{
            es: "petición firmada · solo lectura",
            en: "signed request · read-only",
          }}
        />
      </p>
      <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-surface-muted px-4 py-3">
        <p>
          <T
            text={{
              es: "Estos son los tres más vendidos, en unidades:",
              en: "These are the top three, in units:",
            }}
          />
        </p>
        <div className="mt-3 space-y-2.5 text-xs">
          {susanaRows.map((row) => (
            <div
              key={row.name.es}
              className="grid grid-cols-[5rem_1fr_2.5rem] items-center gap-3"
            >
              <span>
                <T text={row.name} />
              </span>
              <span className="h-2 rounded-full bg-border">
                <span
                  style={{ width: `${row.share}%` }}
                  className="block h-full rounded-full bg-domain"
                />
              </span>
              <span className="text-right font-mono">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const previews: Partial<Record<string, Preview>> = {
  energy: {
    screen: <EnergyScreen />,
    caption: {
      es: "Representación simplificada de la vista de centrales, con datos ficticios.",
      en: "Simplified representation of the power plant view, with made-up data.",
    },
  },
  susana: {
    screen: <SusanaScreen />,
    caption: {
      es: "Representación simplificada de una consulta a Susana, con datos ficticios.",
      en: "Simplified representation of a question to Susana, with made-up data.",
    },
  },
};

/** Muestra cómo se usa un proyecto privado sin exponer pantallas ni datos reales. */
export function ProjectPreview({ slug }: { slug: string }) {
  const preview = previews[slug];
  if (!preview) return null;

  return (
    <figure>
      <div
        aria-hidden="true"
        className="overflow-hidden rounded-xl border border-border bg-surface shadow-md"
      >
        <div className="flex gap-1.5 border-b border-border bg-surface-muted px-4 py-3">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </div>
        {preview.screen}
      </div>
      <figcaption className="mt-3 text-sm text-foreground-muted">
        <T text={preview.caption} />
      </figcaption>
    </figure>
  );
}
