import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { Dictionary } from "@/i18n";
import { Locale } from "@/i18n/config";
import { localizeHref, routeHref } from "@/i18n/paths";

const Footer = ({ dict, locale }: { dict: Dictionary; locale: Locale }) => {
  return (
    <footer className="bg-black text-white">
      <div className="page-width grid gap-8 py-12 md:grid-cols-[1fr_auto] md:items-start">
        <div className="max-w-[560px] text-[11px] leading-relaxed text-white">
          <p className="text-[10px] font-bold tracking-[0.12em] uppercase md:whitespace-nowrap">
            {dict.footer.platform} - {dict.footer.productOf}{" "}
            {dict.site.legalName}
          </p>
          <p className="mt-2">{dict.site.address}</p>
          <p className="mt-1">
            {dict.site.taxLabel}: {dict.site.taxId}
          </p>
          <p className="mt-1">
            {dict.site.phoneLabel}: {dict.site.phone}
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <div className="flex items-center gap-6">
          <Link
            aria-label="GitHub"
            href="https://github.com/vieomics"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white transition-opacity hover:opacity-70"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12.2047 0.00001C6.56031 -0.005731 1.74628 4.08615 0.842541 9.6577C-0.061195 15.2293 3.2126 20.6331 8.56941 22.4118C9.14823 22.5177 9.35294 22.1577 9.35294 21.8541C9.35294 21.5506 9.35294 20.8588 9.35294 19.8988C6.14117 20.5977 5.46353 18.3529 5.46353 18.3529C5.25046 17.6572 4.79779 17.0595 4.18588 16.6659C3.14823 15.96 4.27059 15.96 4.27059 15.96C5.00761 16.0641 5.65578 16.5014 6.02823 17.1459C6.34368 17.7179 6.87393 18.1406 7.50179 18.3208C8.12965 18.5009 8.8034 18.4236 9.37411 18.1059C9.41842 17.5252 9.66876 16.9794 10.08 16.5671C7.5247 16.2777 4.84235 15.2894 4.84235 10.92C4.82481 9.7786 5.24688 8.67412 6.02117 7.8353C5.67632 6.84285 5.71662 5.7571 6.13412 4.79295C6.13412 4.79295 7.10117 4.48236 9.29647 5.97177C11.1816 5.45419 13.1713 5.45419 15.0565 5.97177C17.2518 4.48236 18.2118 4.79295 18.2118 4.79295C18.6351 5.74689 18.6854 6.82486 18.3529 7.81412C19.1272 8.65294 19.5493 9.7574 19.5318 10.8988C19.5318 15.3177 16.8424 16.2847 14.28 16.5459C14.8359 17.1047 15.1218 17.8774 15.0635 18.6635C15.0635 20.2024 15.0635 21.4447 15.0635 21.8188C15.0635 22.1929 15.2682 22.4824 15.8541 22.3694C21.1473 20.5447 24.3569 15.1728 23.4554 9.6469C22.5539 4.1211 17.8034 0.04779 12.2047 0.00001z" />
            </svg>
          </Link>
          <Link
            aria-label="LinkedIn"
            href="https://www.linkedin.com/company/omicstech/?viewAsMember=true"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white transition-opacity hover:opacity-70"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 382 382"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M347.445,0H34.555C15.471,0,0,15.471,0,34.555v312.889C0,366.529,15.471,382,34.555,382h312.889 C366.529,382,382,366.529,382,347.444V34.555C382,15.471,366.529,0,347.445,0z M118.207,329.844c0,5.554-4.502,10.056-10.056,10.056 H65.345c-5.554,0-10.056-4.502-10.056-10.056V150.403c0-5.554,4.502-10.056,10.056-10.056h42.806 c5.554,0,10.056,4.502,10.056,10.056V329.844z M86.748,123.432c-22.459,0-40.666-18.207-40.666-40.666S64.289,42.1,86.748,42.1 s40.666,18.207,40.666,40.666S109.208,123.432,86.748,123.432z M341.91,330.654c0,5.106-4.14,9.246-9.246,9.246H286.73 c-5.106,0-9.246-4.14-9.246-9.246v-84.168c0-12.556,3.683-55.021-32.813-55.021c-28.309,0-34.051,29.066-35.204,42.11v97.079 c0,5.106-4.139,9.246-9.246,9.246h-44.426c-5.106,0-9.246-4.14-9.246-9.246V149.593c0-5.106,4.14-9.246,9.246-9.246h44.426 c5.106,0,9.246,4.14,9.246,9.246v15.655c10.497-15.753,26.097-27.912,59.312-27.912c73.552,0,73.131,68.716,73.131,106.472 L341.91,330.654L341.91,330.654z" />
            </svg>
          </Link>
          </div>
          <a
            href="https://www.dmca.com/site-report/omicslab.io"
            title="DMCA.com Site Report"
            className="dmca-badge"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.dmca.com/Badges/dmca-badge-w100-5x1-08.png?ID=a37d795a-3698-4b42-b62a-163d02b5aadf"
              alt="DMCA.com Protection Status"
            />
          </a>
          <a
            href="https://online.gov.vn/nen-tang/0bb618cb-fc56-41bf-91e1-8114da3f7283"
            target="_blank"
            rel="noopener noreferrer"
            title="Đã xác nhận với Bộ Công Thương"
            className="transition-opacity hover:opacity-70"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://fileserver.online.gov.vn/uploads/Resources/iconxacnhan/DaThongBao.png"
              alt="Đã xác nhận"
              className="block h-11 w-auto"
            />
          </a>
          <Image
            src="/images/logo/vieomics-white.svg"
            alt="Vieomics"
            width={1802}
            height={323}
            className="block h-auto w-[120px]"
          />
        </div>
      </div>
      <div className="page-width flex flex-wrap items-center justify-between gap-x-7 gap-y-3 border-t border-white/15 py-6">
        <p className="micro-label text-white/50">{dict.footer.copyright}</p>
        <nav
          aria-label={dict.footer.legalLabel}
          className="micro-label flex flex-wrap items-center gap-x-7 gap-y-3 text-white/70"
        >
          <Link
            href={routeHref("/dich-vu-tin-sinh-hoc", locale)}
            className="transition-opacity hover:opacity-70"
          >
            {dict.nav.bioinformaticsServices}
          </Link>
          <Link
            href={localizeHref("/terms", locale)}
            className="transition-opacity hover:opacity-70"
          >
            {dict.footer.terms}
          </Link>
          <Link
            href={localizeHref("/privacy", locale)}
            className="transition-opacity hover:opacity-70"
          >
            {dict.footer.privacy}
          </Link>
        </nav>
      </div>
      <Script
        src="https://images.dmca.com/Badges/DMCABadgeHelper.min.js"
        strategy="afterInteractive"
      />
    </footer>
  );
};

export default Footer;
