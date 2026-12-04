"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { Blog } from "@/types/blog";
import { Dictionary } from "@/i18n";
import { Locale } from "@/i18n/config";
import SingleBlog from "./SingleBlog";
import Fuse from "fuse.js";
import { localizePath } from "@/i18n/paths";
import { tagLabel } from "@/utils/tagLabel";
import Link from "next/link";

interface SearchIndexItem {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  date: string;
  coverImage: string | null;
}

interface BlogListProps {
  posts: Blog[];
  allTags: string[];
  dict: Dictionary;
  locale: Locale;
}

const PAGE_SIZE = 9;

const BlogList = ({ posts, allTags, dict, locale }: BlogListProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [fuse, setFuse] = useState<Fuse<SearchIndexItem> | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const appliedUrlTags = useRef(false);

  // A new filter starts a new list, so the pagination goes back to page 1.
  useEffect(() => {
    setPage(1);
  }, [selectedTag, searchQuery]);



  // Deep links such as /blogs?tag=nf-core open the list already filtered. The
  // site is a static export, so the query string can only be read in the
  // browser; values that are not a known tag are ignored instead of leaving
  // the page with an empty list.
  useEffect(() => {
    if (appliedUrlTags.current) return;
    appliedUrlTags.current = true;

    const requested = new URLSearchParams(window.location.search)
      .get("tag")
      ?.trim();
    if (!requested) return;

    const match = allTags.find(
      (tag) => tag.toLowerCase() === requested.toLowerCase(),
    );
    if (match) setSelectedTag(match);
  }, [allTags]);

  useEffect(() => {
    fetch(`/search-index.${locale}.json`)
      .then((res) => res.json())
      .then((data: SearchIndexItem[]) => {
        const index = new Fuse(data, {
          keys: [
            { name: "title", weight: 0.4 },
            { name: "content", weight: 0.3 },
            { name: "tags", weight: 0.2 },
            { name: "excerpt", weight: 0.1 },
          ],
          threshold: 0.3,
          ignoreLocation: true,
          minMatchCharLength: 2,
        });
        setFuse(index);
      })
      .catch((error) => {
        // The list still filters via the local title/excerpt/tag fallback below,
        // so a failed index load degrades gracefully instead of doing nothing.
        console.error("Failed to load the blog search index:", error);
      });
  }, [locale]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Slugs matched by the full-text index for the current query, or null when we
  // should fall back to a local text match (query too short / index unavailable).
  const matchedSlugs = useMemo(() => {
    if (normalizedQuery.length < 2 || !fuse) return null;
    const results = fuse.search(normalizedQuery, { limit: 100 });
    return new Set(results.map((result) => result.item.slug));
  }, [normalizedQuery, fuse]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesTag = selectedTag ? post.tags?.includes(selectedTag) : true;
      if (!matchesTag) return false;

      if (normalizedQuery.length < 2) return true;

      if (matchedSlugs) {
        return post.slug ? matchedSlugs.has(post.slug) : false;
      }

      const haystack = `${post.title ?? ""} ${post.excerpt ?? ""} ${(
        post.tags ?? []
      ).join(" ")}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [posts, selectedTag, normalizedQuery, matchedSlugs]);

  // Counts are per locale and come from the posts, so a tag never shows a
  // number it cannot back. Product and custom solutions stay first.
  const tagCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags ?? []) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return counts;
  }, [posts]);

  const pinnedTags = ["product", "custom-solutions", "fundamental"];
  const orderedTags = [
    ...pinnedTags.filter((tag) => allTags.includes(tag)),
    ...allTags
      .filter((tag) => !pinnedTags.includes(tag))
      .sort((a, b) => (tagCounts.get(b) ?? 0) - (tagCounts.get(a) ?? 0)),
  ];

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visiblePosts = filteredPosts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const goToPage = (next: number) => {
    setPage(next);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={listRef}>
      <div className="mb-10 flex flex-col gap-6 border-b border-line pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full lg:w-80">
          <input
            type="text"
            placeholder={dict.blogPage.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label={dict.blogPage.searchPlaceholder}
            className="w-full rounded-lg border border-line bg-paper-light py-3 pr-10 pl-4 text-sm text-ink placeholder:text-muted"
          />
            <svg
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M9 17A8 8 0 109 1a8 8 0 000 16z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M19 19l-4.35-4.35"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <Link
            href={localizePath("/blogs/topics", locale)}
            className="btn-editorial btn-editorial-ghost min-h-0 rounded-lg px-4 py-3"
          >
            {dict.blogPage.topics.browseTopics}
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTag(null)}
            className={`rounded-md px-3 py-2 text-xs font-semibold normal-case transition-colors ${
              selectedTag === null
                ? "bg-ink text-paper-light"
                : "bg-[#e4e4e4] text-ink/75 hover:bg-[#d8d8d8] hover:text-ink"
            }`}
          >
            {dict.common.all}
          </button>
          {orderedTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
              className={`rounded-md px-3 py-2 text-xs font-semibold normal-case transition-colors ${
                selectedTag === tag
                  ? "bg-ink text-paper-light"
                  : "bg-[#e4e4e4] text-ink/75 hover:bg-[#d8d8d8] hover:text-ink"
              }`}
            >
              {tagLabel(tag, locale)}{" "}
              <span
                className={
                  selectedTag === tag ? "text-paper-light/50" : "text-ink/40"
                }
              >
                {tagCounts.get(tag) ?? 0}
              </span>
            </button>
          ))}
        </div>

        <p className="border-l-2 border-line pl-4 text-xs leading-relaxed text-muted">
          {dict.blogPage.terminologyNote}
        </p>
      </div>

      {filteredPosts.length > 0 ? (
        <>
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {visiblePosts.map((blog, i) => (
              <SingleBlog key={i} blog={blog} dict={dict} locale={locale} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label={dict.blogPage.paginationLabel}
              className="mt-14 flex flex-wrap items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="micro-label rounded-full border border-line px-5 py-2.5 text-muted transition-colors hover:border-ink hover:text-ink disabled:pointer-events-none disabled:opacity-40"
              >
                {dict.blogPage.paginationPrevious}
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (number) => (
                  <button
                    key={number}
                    type="button"
                    onClick={() => goToPage(number)}
                    aria-current={number === currentPage ? "page" : undefined}
                    className={`micro-label h-11 w-11 rounded-full border transition-colors ${
                      number === currentPage
                        ? "border-ink bg-ink text-paper-light"
                        : "border-line text-muted hover:border-ink hover:text-ink"
                    }`}
                  >
                    {number}
                  </button>
                ),
              )}

              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="micro-label rounded-full border border-line px-5 py-2.5 text-muted transition-colors hover:border-ink hover:text-ink disabled:pointer-events-none disabled:opacity-40"
              >
                {dict.blogPage.paginationNext}
              </button>
            </nav>
          )}
        </>
      ) : (
        <div className="border border-line bg-paper-light py-16 text-center">
          <p className="micro-label text-muted">{dict.common.noPosts}</p>
        </div>
      )}
    </div>
  );
};

export default BlogList;
