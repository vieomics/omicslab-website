import { Locale, defaultLocale } from "./config";

/**
 * Split a path into the route part and its `?query` / `#hash` suffix so a
 * trailing slash can be added without mangling the suffix.
 */
function splitSuffix(path: string): [string, string] {
  const index = path.search(/[?#]/);
  return index === -1 ? [path, ""] : [path.slice(0, index), path.slice(index)];
}

/**
 * Prefix a locale-independent path with the locale prefix.
 * Vietnamese (default) has no prefix, English is served under /en.
 *
 * Routes are served with a trailing slash (`trailingSlash: true`), which is
 * what lets GitHub Pages answer both `/blogs` (301) and `/blogs/` (200) from
 * `blogs/index.html`.
 *
 * localizePath("/about", "vi") -> "/about/"
 * localizePath("/about", "en") -> "/en/about/"
 * localizePath("/", "en")       -> "/en/"
 * localizePath("/blogs?tag=x")  -> "/blogs/?tag=x"
 */
export function localizePath(path: string, locale: Locale): string {
  const [rawPath, suffix] = splitSuffix(path);
  const trimmed = `/${rawPath}`.replace(/\/+/g, "/").replace(/\/+$/, "");
  const pathname = trimmed ? `${trimmed}/` : "/";

  return locale === defaultLocale
    ? `${pathname}${suffix}`
    : `/${locale}${pathname}${suffix}`;
}

/**
 * Prefix internal links with the locale, leaving external URLs untouched.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (
    href.startsWith("http") ||
    href.startsWith("#") ||
    href.startsWith("mailto:")
  ) {
    return href;
  }
  return localizePath(href, locale);
}

/**
 * Remove a trailing slash so route comparisons and the blog-slug match work
 * whether `usePathname()` reports `/blogs/` or `/blogs`.
 */
function withoutTrailingSlash(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

/**
 * Remove the locale prefix from a pathname.
 *
 * stripLocale("/en/about/") -> { locale: "en", path: "/about" }
 * stripLocale("/about/")    -> { locale: "vi", path: "/about" }
 * stripLocale("/")          -> { locale: "vi", path: "/" }
 */
export function stripLocale(pathname: string): {
  locale: Locale;
  path: string;
} {
  const englishPrefix = "/en";
  if (pathname === englishPrefix || pathname.startsWith(`${englishPrefix}/`)) {
    const rest = pathname.slice(englishPrefix.length);
    return { locale: "en", path: withoutTrailingSlash(rest) };
  }
  return { locale: defaultLocale, path: withoutTrailingSlash(pathname) };
}

/**
 * Build the equivalent path in the target locale.
 * Blog detail pages without a translation fall back to the blog index.
 */
export function switchLocalePath(
  pathname: string,
  target: Locale,
  translatedSlugs: string[] = [],
): string {
  const { path } = stripLocale(pathname);

  const blogMatch = path.match(/^\/blogs\/([^/]+)$/);
  if (blogMatch) {
    const slug = blogMatch[1];
    if (!translatedSlugs.includes(slug)) {
      return localizePath("/blogs", target);
    }
    return localizePath(`/blogs/${slug}`, target);
  }

  return localizePath(path, target);
}
