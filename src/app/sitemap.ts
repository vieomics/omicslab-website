import type { MetadataRoute } from "next";
import { Locale, defaultLocale } from "@/i18n/config";
import { localizePath, localizedRoutePaths } from "@/i18n/paths";
import { siteUrl } from "@/i18n/site";
import { getAllPosts, getPostTranslation } from "@/utils/markdown";

export const dynamic = "force-static";

const localeList: Locale[] = ["vi", "en"];

const staticPaths = [
  "/",
  "/about",
  "/blogs",
  "/blogs/topics",
  "/guide",
  "/guide/videos",
  "/contact",
  "/privacy",
  "/terms",
  "/policies",
  "/policies/security",
  "/policies/pricing",
  "/policies/payment",
  "/policies/service-provision",
  "/policies/conditions",
  "/policies/rights-obligations",
  "/policies/complaints",
  "/policies/support",
  "/solutions",
  "/solutions/data-platform",
  "/solutions/metagenomics",
  "/solutions/methylation",
  "/solutions/variants",
];

/** Routes whose slug differs per locale (see `localizedRoutePaths`). */
const localizedPaths = Object.values(localizedRoutePaths);

function localizedAlternates(paths: { vi: string; en: string }): Record<
  string,
  string
> {
  const vi = `${siteUrl}${localizePath(paths.vi, "vi")}`;
  const en = `${siteUrl}${localizePath(paths.en, "en")}`;
  return {
    vi,
    en,
    "x-default": vi,
  };
}

function staticAlternates(path: string): Record<string, string> {
  const vi = `${siteUrl}${localizePath(path, "vi")}`;
  const en = `${siteUrl}${localizePath(path, "en")}`;
  return {
    vi,
    en,
    "x-default": vi,
  };
}

/**
 * `updated` (frontmatter) is the last substantive edit and is what the page
 * exposes as `dateModified`; the publication date is only the fallback.
 */
function toLastModified(value: unknown): Date | undefined {
  if (!value) {
    return undefined;
  }

  const date = value instanceof Date ? value : new Date(String(value));
  return isNaN(date.getTime()) ? undefined : date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const paths of localizedPaths) {
    for (const locale of localeList) {
      entries.push({
        url: `${siteUrl}${localizePath(paths[locale], locale)}`,
        changeFrequency: "weekly",
        priority: 0.9,
        alternates: {
          languages: localizedAlternates(paths),
        },
      });
    }
  }

  for (const path of staticPaths) {
    for (const locale of localeList) {
      entries.push({
        url: `${siteUrl}${localizePath(path, locale)}`,
        changeFrequency: "weekly",
        priority: path === "/" ? 1 : 0.8,
        alternates: {
          languages: staticAlternates(path),
        },
      });
    }
  }

  for (const locale of localeList) {
    for (const post of getAllPosts(locale, [
      "slug",
      "date",
      "updated",
      "coverImage",
    ])) {
      const slug = post.slug as string;
      const coverImage = post.coverImage as string | null;
      const translation = getPostTranslation(locale, slug);
      const otherLocale: Locale = locale === "vi" ? "en" : "vi";
      const languages: Record<string, string> = {
        [locale]: `${siteUrl}${localizePath(`/blogs/${slug}`, locale)}`,
      };

      if (translation) {
        languages[otherLocale] = `${siteUrl}${localizePath(
          `/blogs/${translation}`,
          otherLocale,
        )}`;
      }

      const defaultSlug = locale === defaultLocale ? slug : translation;
      languages["x-default"] = `${siteUrl}${localizePath(
        `/blogs/${defaultSlug ?? slug}`,
        defaultSlug ? defaultLocale : locale,
      )}`;

      entries.push({
        url: `${siteUrl}${localizePath(`/blogs/${slug}`, locale)}`,
        lastModified: toLastModified(post.updated) ?? toLastModified(post.date),
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: { languages },
        images: coverImage
          ? [
              coverImage.startsWith("http")
                ? coverImage
                : `${siteUrl}${coverImage}`,
            ]
          : undefined,
      });
    }
  }

  return entries;
}
