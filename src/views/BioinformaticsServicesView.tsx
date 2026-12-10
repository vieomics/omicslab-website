import Contact from "@/components/Contact";
import SingleBlog from "@/components/Blog/SingleBlog";
import SingleFaq from "@/components/Faq/SingleFaq";
import { Dictionary } from "@/i18n";
import { Locale } from "@/i18n/config";
import { routeHref } from "@/i18n/paths";
import { getAuthorByKey } from "@/utils/authors";
import Link from "next/link";

type BioinformaticsServicesContent = {
  title: string;
  subtitle: string;
  intro: string;
  services: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; description: string; href: string }>;
  };
  guideLink: { label: string; href: string };
  process: {
    title: string;
    subtitle: string;
    steps: Array<{ title: string; text: string }>;
  };
  blog: {
    title: string;
    subtitle: string;
    slugs: string[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: Array<{ question: string; answer: string }>;
  };
  note: {
    label: string;
    text: string;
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

export default function BioinformaticsServicesView({
  content,
  dict,
  locale,
  posts,
}: {
  content: BioinformaticsServicesContent;
  dict: Dictionary;
  locale: Locale;
  posts: any[];
}) {
  const blogSlugs = new Set(content.blog.slugs);
  const blogCards = posts
    .filter((post) => blogSlugs.has(post.slug as string))
    .map((post) => ({
      title: post.title as string,
      slug: post.slug as string,
      excerpt: post.description as string,
      coverImage: (post.coverImage as string | null) ?? undefined,
      date: post.date as string,
      author: post.author as string,
      tags: (post.tags as string[]) || [],
      authorData: post.author ? getAuthorByKey(post.author as string) : null,
    }));

  return (
    <div>
      <section className="band-dark pt-36 pb-16 lg:pt-[190px] lg:pb-24">
        <div className="page-width">
          <h1 className="display-lg max-w-[1100px] text-white">
            {content.title}
          </h1>
          <p className="mt-6 max-w-[820px] text-base leading-relaxed text-white sm:text-lg">
            {content.subtitle}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-width">
          <div className="rule-accent max-w-[900px]">
            {content.intro.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="text-ink mt-5 text-base leading-relaxed first:mt-0"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <Link
            href={routeHref(content.guideLink.href, locale)}
            className="micro-label mt-6 inline-block text-ink decoration-accent underline decoration-2 underline-offset-4 transition-opacity hover:opacity-70"
          >
            {content.guideLink.label} →
          </Link>
        </div>
      </section>

      <section className="section-pad rule-top">
        <div className="page-width">
          <h2 className="display-md text-ink">{content.services.title}</h2>
          <p className="text-muted mt-5 max-w-[820px] text-base leading-relaxed">
            {content.services.subtitle}
          </p>

          <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {content.services.items.map((item) => (
              <Link
                key={item.href}
                href={routeHref(item.href, locale)}
                className="group bg-paper-light p-6 transition-colors hover:bg-white sm:p-8"
              >
                <h3 className="text-lg font-bold text-ink group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4">
                  {item.title}
                </h3>
                <p className="text-muted mt-3 text-sm leading-relaxed">
                  {item.description}
                </p>
                <span aria-hidden="true" className="text-ink mt-5 block">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad rule-top">
        <div className="page-width">
          <h2 className="display-md text-ink">{content.process.title}</h2>
          <p className="text-muted mt-5 max-w-[820px] text-base leading-relaxed">
            {content.process.subtitle}
          </p>

          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {content.process.steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-ink pt-5">
                <span className="micro-label text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-bold text-ink">
                  {step.title}
                </h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {blogCards.length > 0 && (
        <section className="section-pad rule-top">
          <div className="page-width">
            <h2 className="display-md text-ink">{content.blog.title}</h2>
            <p className="text-muted mt-5 max-w-[820px] text-base leading-relaxed">
              {content.blog.subtitle}
            </p>

            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogCards.map((blog) => (
                <SingleBlog
                  key={blog.slug}
                  blog={blog}
                  dict={dict}
                  locale={locale}
                />
              ))}
            </div>
          </div>
        </section>
      )}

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

          <div className="border-line bg-paper-light mt-10 max-w-[900px] border px-5 py-4">
            <p className="micro-label text-ink">{content.note.label}</p>
            <p className="text-muted mt-2 text-sm leading-relaxed">
              {content.note.text}
            </p>
          </div>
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
