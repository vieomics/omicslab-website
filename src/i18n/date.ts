import { format } from "date-fns";
import { enUS, vi as viLocale } from "date-fns/locale";
import { Locale } from "./config";

/**
 * Blog dates are authored as calendar days (`date: 2026-12-04`), which
 * JavaScript parses as UTC midnight. Formatting that instant in the visitor's
 * timezone moves the day back for anyone west of UTC, so the date computed
 * during hydration no longer matches the server HTML. Rebuilding the date from
 * its calendar parts keeps the same day everywhere.
 */
function parseCalendarDate(date: string | Date): Date {
  if (date instanceof Date) {
    if (isNaN(date.getTime())) {
      return date;
    }
    return new Date(
      date.getUTCFullYear(),
      date.getUTCMonth(),
      date.getUTCDate(),
      12,
    );
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(date.trim());
  if (match) {
    return new Date(
      Number(match[1]),
      Number(match[2]) - 1,
      Number(match[3]),
      12,
    );
  }

  return new Date(date);
}

export function formatDate(date: string | Date, locale: Locale): string {
  const value = parseCalendarDate(date);
  if (isNaN(value.getTime())) {
    return "";
  }
  const pattern = locale === "vi" ? "d MMMM, yyyy" : "dd MMM yyyy";
  return format(value, pattern, {
    locale: locale === "vi" ? viLocale : enUS,
  });
}
