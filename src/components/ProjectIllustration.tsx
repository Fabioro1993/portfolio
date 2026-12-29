"use client";

import Image from "next/image";
import { useLocale } from "@/components/LocaleProvider";
import type { Illustration } from "@/types/portfolio";

interface Props {
  illustration: Illustration;
  className?: string;
}

export function ProjectIllustration({ illustration, className = "" }: Props) {
  const { locale } = useLocale();

  return (
    <Image
      src={illustration.src}
      alt={illustration.alt[locale]}
      width={160}
      height={160}
      className={`shrink-0 rounded-3xl border border-border object-cover shadow-md ${className}`}
    />
  );
}
