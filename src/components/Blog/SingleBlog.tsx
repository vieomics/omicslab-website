import { Blog } from "@/types/blog";
import { Dictionary } from "@/i18n";
import { Locale } from "@/i18n/config";
import { localizePath } from "@/i18n/paths";
import { formatDate } from "@/i18n/date";
import { tagLabel } from "@/utils/tagLabel";
import Image from "next/image";
import Link from "next/link";

const SingleBlog = ({
  blog,
  dict,
  locale,
}: {
  blog: Blog;
  dict: Dictionary;
  locale: Locale;
}) => {
  const { title, coverImage, excerpt, date, slug, author, authorData, tags } =
    blog;
  const href = localizePath(`/blogs/${slug}`, locale);
  const tag = tags?.[0];
  const readingTime = Number(blog.readingTime) || 0;

  if (blog.comingSoon) {
    return (
      <article className="flex h-full flex-col rounded-3xl bg-paper-light p-3 ring-1 ring-line/60">
        <div className="flex aspect-video w-full items-center justify-center rounded-2xl bg-[#e4e4e4]">
          <span className="text-sm font-semibold tracking-[0.18em] text-ink/50 uppercase">
            {dict.common.comingSoon}
          </span>
        </div>

        <div className="flex flex-1 flex-col px-3 pt-5 pb-2">
          {tag && (
            <span className="mb-4 inline-flex w-fit items-center rounded-md bg-[#e4e4e4] px-3 py-1.5 text-xs font-semibold tracking-[0.02em] normal-case text-ink/80">
              {tagLabel(tag, locale)}
            </span>
          )}

          <h3 className="display-sm mb-3">{title}</h3>

          {excerpt && (
            <p className="line-clamp-3 text-sm leading-7 text-muted">{excerpt}</p>
          )}

          <div className="mt-auto flex items-center gap-3 pt-6">
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-paper ring-1 ring-line">
              {authorData?.image_url && (
                <Image
                  src={authorData.image_url}
                  alt={authorData.name}
                  width={44}
                  height={44}
                  className="h-full w-full object-cover"
                  unoptimized
                />
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">
                {authorData?.name || author || dict.common.anonymous}
              </p>
              <p className="text-sm text-muted">{dict.common.comingSoon}</p>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col rounded-3xl bg-paper-light p-3 ring-1 ring-line/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.35)] hover:ring-ink/25">
      <Link href={href} className="block overflow-hidden rounded-2xl bg-paper">
        <div className="aspect-video w-full">
          <Image
            src={coverImage || "/images/blog/placeholder.jpg"}
            alt={title ?? ""}
            className="h-full w-full object-contain"
            width={800}
            height={450}
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col px-3 pt-5 pb-2">
        {tag && (
          <span className="mb-4 inline-flex w-fit items-center gap-0.5 rounded-md bg-[#e4e4e4] px-3 py-1.5 text-xs font-semibold tracking-[0.02em] normal-case text-ink/80">
            {tagLabel(tag, locale)}
          </span>
        )}

        <h3 className="display-sm mb-3">
          <Link
            href={href}
            className="text-ink transition-colors hover:text-muted"
          >
            {title}
          </Link>
        </h3>

        {excerpt && (
          <p className="line-clamp-3 text-sm leading-7 text-muted">{excerpt}</p>
        )}

        <div className="mt-auto flex items-center gap-3 pt-6">
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-paper ring-1 ring-line">
            {authorData?.image_url && (
              <Image
                src={authorData.image_url}
                alt={authorData.name}
                width={44}
                height={44}
                className="h-full w-full object-cover"
                unoptimized
              />
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">
              {authorData?.name || author || dict.common.anonymous}
            </p>
            <p className="text-sm text-muted">
              {date ? formatDate(date, locale) : dict.common.noDate}
              {readingTime > 0 && (
                <>
                  {" · "}
                  {readingTime} {dict.blogPage.readingTimeSuffix}
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

export default SingleBlog;
