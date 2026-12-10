import { getDictionary } from "@/i18n";
import { localizePath } from "@/i18n/paths";
import { siteUrl } from "@/i18n/site";
import type { Metadata } from "next";
import Link from "next/link";

// "Custom Solutions" has been folded into the Bioinformatics Services
// landing page. This route is kept only as a redirect stub for existing
// bookmarks/indexed URLs; it is noindex and out of the sitemap/nav.
const dict = getDictionary("en");
const LANDING_PATH = "/dich-vu-tin-sinh-hoc";

export const metadata: Metadata = {
  title: dict.nav.bioinformaticsServices,
  description: dict.bioinformaticsServices.metadataDescription,
  robots: { index: false, follow: true },
  alternates: {
    canonical: `${siteUrl}${localizePath(LANDING_PATH, "en")}`,
  },
};

export default function CustomSolutionsRedirectPage() {
  const target = localizePath(LANDING_PATH, "en");
  return (
    <main className="section-pad">
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <div className="page-width">
        <h1 className="display-md text-ink">
          {dict.nav.bioinformaticsServices}
        </h1>
        <p className="mt-4">
          <Link
            href={target}
            className="micro-label text-ink decoration-accent underline decoration-2 underline-offset-4"
          >
            {dict.nav.bioinformaticsServices} →
          </Link>
        </p>
      </div>
    </main>
  );
}
