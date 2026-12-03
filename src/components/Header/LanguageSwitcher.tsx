"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/paths";

interface LanguageSwitcherProps {
  locale: Locale;
  ariaLabel: string;
  translatedSlugs: string[];
  className?: string;
}

export default function LanguageSwitcher({
  locale,
  ariaLabel,
  translatedSlugs,
  className = "",
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const target: Locale = locale === "vi" ? "en" : "vi";
  const href = switchLocalePath(pathname, target, translatedSlugs);

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={`inline-flex h-9 w-[68px] items-center justify-center gap-1.5 rounded-full border border-white/25 text-[11px] font-bold tracking-[0.12em] text-white uppercase transition-colors hover:border-accent ${className}`}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      {target.toUpperCase()}
    </Link>
  );
}
