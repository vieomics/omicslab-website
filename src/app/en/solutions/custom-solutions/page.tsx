import ClientRedirect from "@/components/Common/ClientRedirect";
import { getDictionary } from "@/i18n";
import { routePath } from "@/i18n/paths";
import { siteUrl } from "@/i18n/site";
import type { Metadata } from "next";
import Link from "next/link";

// "Custom Solutions" has been folded into the Bioinformatics Services
// landing page. This route is kept only for existing bookmarks and indexed
// URLs: noindex, canonical to the landing page, meta-refresh fallback plus
// a client-side redirect, and a visible link if both are blocked.
const dict = getDictionary("en");

export const metadata: Metadata = {
  title: dict.nav.bioinformaticsServices,
  description: dict.bioinformaticsServices.metadataDescription,
  robots: { index: false, follow: true },
  alternates: {
    canonical: `${siteUrl}${routePath("bioinformaticsServices", "en")}`,
  },
};

export default function CustomSolutionsRedirectPage() {
  const target = routePath("bioinformaticsServices", "en");
  return (
    <main className="section-pad">
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <ClientRedirect to={target} />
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
