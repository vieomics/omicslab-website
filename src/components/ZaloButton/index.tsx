import { Dictionary } from "@/i18n";

export default function ZaloButton({ dict }: { dict: Dictionary }) {
  return (
    <a
      href={dict.site.zaloHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${dict.common.zaloAria} (${dict.site.zalo})`}
      title={`${dict.common.zaloLabel} ${dict.site.zalo}`}
      className="fixed right-6 bottom-24 z-[999] flex h-16 w-16 items-center justify-center print:hidden"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full bg-[#0068FF]/10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-full bg-[#0068FF]/20"
      />
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#0068FF] shadow-[0_12px_32px_-10px_rgba(0,104,255,0.8)] transition-transform duration-300 hover:scale-105">
        <svg
          viewBox="0 0 64 64"
          className="h-10 w-10"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M14 20c0-5.5 4.5-10 10-10h16c5.5 0 10 4.5 10 10v10c0 5.5-4.5 10-10 10H30l-8 6 1.8-6H24c-5.5 0-10-4.5-10-10V20z"
            fill="#ffffff"
          />
          <text
            x="32"
            y="33"
            textAnchor="middle"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="13"
            fontWeight="700"
            fill="#0068FF"
          >
            Zalo
          </text>
        </svg>
      </span>
    </a>
  );
}
