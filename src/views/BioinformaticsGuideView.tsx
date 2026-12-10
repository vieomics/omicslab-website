import Contact from "@/components/Contact";
import SingleFaq from "@/components/Faq/SingleFaq";
import { Dictionary } from "@/i18n";
import { Locale } from "@/i18n/config";
import { routeHref } from "@/i18n/paths";
import Link from "next/link";

type BioinformaticsGuideContent = {
  title: string;
  subtitle: string;
  intro: string;
  sections: Array<{ title: string; paragraphs: string[] }>;
  checklist: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; text: string }>;
  };
  faq: {
    title: string;
    subtitle: string;
    items: Array<{ question: string; answer: string }>;
  };
  related: {
    title: string;
    subtitle: string;
    links: Array<{ label: string; href: string }>;
  };
  cta: {
    title: string;
    paragraph: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
};

export default function BioinformaticsGuideView({
  content,
  dict,
  locale,
}: {
  content: BioinformaticsGuideContent;
  dict: Dictionary;
  locale: Locale;
}) {
  return (
    <div>
      <section className="band-dark pt-36 pb-16 lg:pt-[190px] lg:pb-24">
        <div className="page-width">
          <h1 className="display-lg max-w-[1000px] text-white">
            {content.title}
          </h1>
          <p className="mt-6 max-w-[820px] text-base leading-relaxed text-white sm:text-lg">
            {content.subtitle}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-width">
          <div className="rule-accent max-w-[820px]">
            {content.intro.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="text-ink mt-5 text-base leading-relaxed first:mt-0"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-14 max-w-[820px]">
            {content.sections.map((section) => (
              <div key={section.title} className="rule-top mt-10 pt-8 first:mt-0">
                <h2 className="display-md text-ink">{section.title}</h2>
                {section.paragraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-muted mt-4 text-base leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad rule-top">
        <div className="page-width">
          <h2 className="display-md max-w-[820px] text-ink">
            {content.checklist.title}
          </h2>
          <p className="text-muted mt-5 max-w-[820px] text-base leading-relaxed">
            {content.checklist.subtitle}
          </p>

          <ol className="mt-10 grid gap-8 md:grid-cols-2">
            {content.checklist.items.map((item, i) => (
              <li key={item.title} className="border-t-2 border-ink pt-5">
                <span className="micro-label text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-bold text-ink">
                  {item.title}
                </h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad rule-top">
        <div className="page-width">
          <h2 className="display-md max-w-[820px] text-ink">
            {content.faq.title}
          </h2>
          <p className="text-muted mt-5 max-w-[820px] text-base leading-relaxed">
            {content.faq.subtitle}
          </p>

          <div className="mt-10 max-w-[880px] border-b border-line">
            {content.faq.items.map((item) => (
              <SingleFaq
                key={item.question}
                question={item.question}
                answer={item.answer}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad rule-top">
        <div className="page-width">
          <h2 className="display-md text-ink">{content.related.title}</h2>
          <p className="text-muted mt-5 max-w-[820px] text-base leading-relaxed">
            {content.related.subtitle}
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {content.related.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={routeHref(link.href, locale)}
                  className="inline-flex items-center border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-paper-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-width">
          <div className="band-dark px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
            <h2 className="display-md max-w-[760px] text-white">
              {content.cta.title}
            </h2>
            <p className="mt-4 max-w-[640px] text-sm leading-relaxed text-white/65 sm:text-base">
              {content.cta.paragraph}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={routeHref(content.cta.primaryHref, locale)}
                target={
                  content.cta.primaryHref.startsWith("http")
                    ? "_blank"
                    : undefined
                }
                rel={
                  content.cta.primaryHref.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="btn-editorial btn-editorial-inverse"
              >
                {content.cta.primaryLabel}
              </Link>
              <Link
                href={routeHref(content.cta.secondaryHref, locale)}
                className="btn-editorial border-white/40 bg-transparent text-white hover:border-white hover:bg-white hover:text-ink"
              >
                {content.cta.secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Contact dict={dict} fullHeight={false} />
    </div>
  );
}
