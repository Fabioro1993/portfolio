import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/components/LocaleProvider";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-24">
      <p className="font-mono text-sm text-foreground/70">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">
        <T text={{ es: "Página no encontrada", en: "Page not found" }} />
      </h1>
      <p className="mt-4 text-lg text-foreground/70">
        <T
          text={{
            es: "El enlace no existe o cambió de dirección.",
            en: "This link does not exist or has moved.",
          }}
        />
      </p>
      <Link
        href="/#proyectos"
        className="mt-8 inline-block underline underline-offset-4"
      >
        <T text={{ es: "Ver proyectos", en: "View projects" }} />
      </Link>
    </main>
  );
}
