import type { Locale } from "@/i18n/config";

/**
 * A few tag keys are content categories rather than topic labels, so they get
 * a localized display name. The key stays canonical for filtering and URLs.
 */
const TAG_LABELS: Record<string, Record<Locale, string>> = {
  fundamental: { en: "fundamentals", vi: "fundamentals" },
};

export function tagLabel(tag: string, locale: Locale): string {
  return TAG_LABELS[tag]?.[locale] ?? tag;
}
