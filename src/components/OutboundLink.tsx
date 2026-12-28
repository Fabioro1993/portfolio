import type { ReactNode } from "react";
import { T } from "@/components/LocaleProvider";

interface Props {
  href: string;
  className?: string;
  children: ReactNode;
}

/** Abre sitios externos y archivos en otra pestaña; mailto: queda en la misma para no dejar una vacía. */
export function OutboundLink({ href, className, children }: Props) {
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <span className="sr-only">
        {" "}
        <T
          text={{
            es: "(se abre en una pestaña nueva)",
            en: "(opens in a new tab)",
          }}
        />
      </span>
    </a>
  );
}
