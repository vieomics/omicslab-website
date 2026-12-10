import CodeBlockWrapper from "@/components/Blog/CodeBlockWrapper";
import GlossaryArticle from "@/components/Blog/GlossaryArticle";
import JsonLd from "@/components/Seo/JsonLd";
import TableOfContents from "@/components/Blog/TableOfContents";
import SharePost from "@/components/Blog/SharePost";
import ScholarLink from "@/components/Common/ScholarLink";
import { Blog } from "@/types/blog";
import { Dictionary } from "@/i18n";
import { Locale } from "@/i18n/config";
import { formatDate } from "@/i18n/date";
import { localizePath, routePath } from "@/i18n/paths";
import { tagLabel } from "@/utils/tagLabel";
import { siteUrl } from "@/i18n/site";
import { TocItem } from "@/utils/toc";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/utils/structuredData";
import Image from "next/image";
import Link from "next/link";

interface BlogPostViewProps {
  dict: Dictionary;
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  content: string;
  coverImage: string;
  author: string;
  authorImage: string;
  authorWall?: string | null;
  authorTitle?: string | null;
  authorScholar?: string | null;
  authorLinkedin?: string | null;
  authorGithub?: string | null;
  authorOrcid?: string | null;
  date: string;
  updated?: string;
  tags?: string[];
  citations?: string[];
  readingTime?: number;
  headings: TocItem[];
  relatedPosts: Blog[];
  translationSlug: string | null;
}

export default function BlogPostView({
  dict,
  locale,
  slug,
  title,
  description,
  content,
  coverImage,
  author,
  authorImage,
  authorWall,
  authorTitle,
  authorScholar,
  authorLinkedin,
  authorGithub,
  authorOrcid,
  date,
  updated,
  tags = [],
  citations = [],
  readingTime = 0,
  headings,
  relatedPosts,
}: BlogPostViewProps) {
  // The service cross-link belongs on editorial posts, not on every how-to.
  const showServiceBox = tags.some((tag) =>
    ["article", "custom-solutions", "product"].includes(tag),
  );

  const postingJsonLd = blogPostingJsonLd({
    locale,
    slug,
    title,
    description,
    image: coverImage,
    date,
    updated,
    tags,
    citations,
    author,
    authorUrl: authorLinkedin || authorScholar || authorGithub,
    authorSameAs: [authorScholar, authorLinkedin, authorGithub, authorOrcid],
  });
  const breadcrumb = breadcrumbJsonLd({
    locale,
    slug,
    title,
    homeLabel: dict.nav.home,
    blogLabel: dict.nav.blog,
  });

  return (
    <>
      <JsonLd data={postingJsonLd} />
      <JsonLd data={breadcrumb} />
      <CodeBlockWrapper
        copyLabel={dict.common.copy}
        copiedLabel={dict.common.copied}
      />

      <section className="section-pad">
        <div className="page-width">
          <header className="lg:grid lg:grid-cols-12 lg:gap-x-14">
            <nav
              aria-label={dict.common.breadcrumb}
              className="micro-label text-muted mb-8 flex flex-wrap items-center gap-2 lg:col-span-8"
            >
              <Link
                href={localizePath("/", locale)}
                className="transition-colors hover:text-ink"
              >
                {dict.nav.home}
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href={localizePath("/blogs", locale)}
                className="transition-colors hover:text-ink"
              >
                {dict.nav.blog}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink line-clamp-1">{title}</span>
            </nav>

            <h1 className="max-w-[900px] text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl lg:col-span-8 lg:w-[calc(100%+3.5rem)] lg:max-w-none lg:text-5xl">
              {title}
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted lg:col-span-8">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-line">
                  <Image
                    src={authorImage}
                    alt={author}
                    className="h-full w-full object-cover"
                    width={36}
                    height={36}
                    unoptimized
                  />
                </div>
                <span className="font-semibold text-ink">{author}</span>
                {authorScholar && <ScholarLink href={authorScholar} size={14} />}
              </div>
              <span aria-hidden="true">·</span>
              <span>{formatDate(date, locale)}</span>
              {readingTime > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {readingTime} {dict.blogPage.readingTimeSuffix}
                  </span>
                </>
              )}
            </div>
          </header>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
            <article className="min-w-0 lg:col-span-8">
              <div className="overflow-hidden rounded-3xl bg-paper-light">
                <div className="aspect-[16/6.3] w-full border-b border-line">
                  <Image
                    src={coverImage}
                    alt={title}
                    width={1600}
                    height={900}
                    className="h-full w-full object-cover object-top"
                    preload
                  />
                </div>

                <GlossaryArticle html={content} locale={locale} />
                {tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3 border-t border-line px-6 py-6 sm:px-10">
                    <span className="text-sm font-semibold text-ink">
                      {dict.common.tags}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <Link
                          key={tag}
                          href={`${localizePath("/blogs", locale)}?tag=${encodeURIComponent(tag)}`}
                          className="inline-flex items-center rounded-md bg-[#e4e4e4] px-3 py-1.5 text-sm font-medium text-ink/80 transition-colors hover:bg-[#d8d8d8] hover:text-ink"
                        >
                          {tagLabel(tag, locale)}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>

            <aside className="min-w-0 lg:col-span-4">
              <div className="space-y-10 lg:sticky lg:top-24">
                <div className="overflow-hidden rounded-3xl border border-line bg-paper-light text-center">
                  {authorWall && (
                    <div className="relative h-28 w-full">
                      <Image
                        src={authorWall}
                        alt={`${author} — profile wallpaper`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 360px"
                        className="object-cover object-center"
                        unoptimized
                      />
                    </div>
                  )}
                  <div className="px-6 pb-6">
                    <div
                      className={`mx-auto h-16 w-16 overflow-hidden rounded-full border border-line ${
                        authorWall
                          ? "relative z-10 -mt-8 ring-4 ring-paper-light"
                          : "mt-6"
                      }`}
                    >
                      <Image
                        src={authorImage}
                        alt={author}
                        width={64}
                        height={64}
                        className="h-full w-full object-cover"
                        unoptimized
                      />
                    </div>
                    <p className="mt-4 text-xl font-bold text-ink">{author}</p>
                    {authorTitle && (
                      <p className="mt-2 text-sm text-muted">{authorTitle}</p>
                    )}
                    <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
                      {authorScholar && (
                        <a
                          href={authorScholar}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="micro-label text-ink decoration-accent underline decoration-2 underline-offset-4 transition-opacity hover:opacity-70"
                        >
                          {dict.common.googleScholar} ↗
                        </a>
                      )}
                      {authorLinkedin && (
                        <a
                          href={authorLinkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="micro-label text-ink decoration-accent underline decoration-2 underline-offset-4 transition-opacity hover:opacity-70"
                        >
                          {dict.common.linkedin} ↗
                        </a>
                      )}
                      {authorGithub && (
                        <a
                          href={authorGithub}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="micro-label text-ink decoration-accent underline decoration-2 underline-offset-4 transition-opacity hover:opacity-70"
                        >
                          {dict.common.github} ↗
                        </a>
                      )}
                      {authorOrcid && (
                        <a
                          href={authorOrcid}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="micro-label text-ink decoration-accent underline decoration-2 underline-offset-4 transition-opacity hover:opacity-70"
                        >
                          ORCID ↗
                        </a>
                      )}
                  </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="micro-label text-muted">{dict.common.share}</span>
                  <SharePost
                    url={`${siteUrl}${localizePath(`/blogs/${slug}`, locale)}`}
                    title={title}
                    facebookLabel={dict.common.shareFacebook}
                    linkedinLabel={dict.common.shareLinkedIn}
                  />
                </div>

                {showServiceBox && (
                <div className="rule-top pt-8">
                  <h2 className="micro-label text-muted">
                    {dict.blogPage.serviceBox.title}
                  </h2>
                  <p className="text-muted mt-4 text-sm leading-relaxed">
                    {dict.blogPage.serviceBox.text}
                  </p>
                  <Link
                    href={routePath("bioinformaticsServices", locale)}
                    className="micro-label mt-4 inline-block text-ink decoration-accent underline decoration-2 underline-offset-4 transition-opacity hover:opacity-70"
                  >
                    {dict.blogPage.serviceBox.linkLabel}
                  </Link>
                </div>
                )}

                <TableOfContents
                  headings={headings}
                  title={dict.common.tableOfContents}
                />

                {relatedPosts.length > 0 && (
                  <div className="rule-top pt-8">
                    <h2 className="micro-label text-muted">
                      {dict.common.relatedArticles}
                    </h2>
                    <ul className="mt-5 space-y-4">
                      {relatedPosts.slice(0, 6).map((blog) => (
                        <li key={blog.slug}>
                          <Link
                            href={localizePath(`/blogs/${blog.slug}`, locale)}
                            className="block border-l-2 border-line pl-4 transition-colors hover:border-ink"
                          >
                            <span className="line-clamp-2 text-base leading-snug font-semibold text-ink">
                              {blog.title}
                            </span>
                            <span className="mt-1 block text-sm text-muted">
                              {blog.date
                                ? formatDate(blog.date, locale)
                                : dict.common.noDate}
                              {Number(blog.readingTime) > 0 && (
                                <>
                                  {" · "}
                                  {blog.readingTime}{" "}
                                  {dict.blogPage.readingTimeSuffix}
                                </>
                              )}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={localizePath("/blogs", locale)}
                      className="micro-label mt-6 inline-block text-ink decoration-accent underline decoration-2 underline-offset-4 transition-opacity hover:opacity-70"
                    >
                      {dict.common.browseAllArticles} →
                    </Link>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
