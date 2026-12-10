"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { glossaryById } from "@/data/glossary";
import type { Locale } from "@/i18n/config";

interface GlossaryArticleProps {
  html: string;
  locale: Locale;
}

interface ActiveTerm {
  id: string;
  anchor: HTMLElement;
}

const POPOVER_GAP = 8;
const VIEWPORT_MARGIN = 8;
const POPOVER_WIDTH = 360;
const HIDE_DELAY_MS = 180;

export default function GlossaryArticle({ html, locale }: GlossaryArticleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | null>(null);
  const [active, setActive] = useState<ActiveTerm | null>(null);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);

  const term = active ? glossaryById[active.id] : undefined;

  const cancelHide = useCallback(() => {
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  }, []);

  // Initial placement from the live anchor rect (below the term, clamped
  // horizontally). Set synchronously with the active term so the popover
  // never renders at a stale or zero position.
  const initialPosition = useCallback((anchor: HTMLElement) => {
    const rect = anchor.getBoundingClientRect();
    const width = Math.min(POPOVER_WIDTH, window.innerWidth - VIEWPORT_MARGIN * 2);
    const left = Math.max(
      VIEWPORT_MARGIN,
      Math.min(rect.left, window.innerWidth - VIEWPORT_MARGIN - width),
    );
    return { top: rect.bottom + POPOVER_GAP, left };
  }, []);

  // After mount, flip above the term when there is no room below.
  const adjustPosition = useCallback((anchor: HTMLElement) => {
    const popover = popoverRef.current;
    if (!popover) return;
    const rect = anchor.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;
    const height = popover.offsetHeight;
    const below = rect.bottom + POPOVER_GAP;
    if (below + height > window.innerHeight - VIEWPORT_MARGIN) {
      setPosition((prev) =>
        prev
          ? { ...prev, top: Math.max(VIEWPORT_MARGIN, rect.top - POPOVER_GAP - height) }
          : prev,
      );
    }
  }, []);

  const show = useCallback(
    (anchor: HTMLElement) => {
      const id = anchor.dataset.glossary;
      if (!id || !glossaryById[id]) return;
      cancelHide();
      anchor.setAttribute("aria-expanded", "true");
      setActive((prev) => {
        if (prev && prev.anchor !== anchor) {
          prev.anchor.setAttribute("aria-expanded", "false");
        }
        return { id, anchor };
      });
      setPosition(initialPosition(anchor));
    },
    [cancelHide, initialPosition],
  );

  const hide = useCallback(() => {
    cancelHide();
    setActive((prev) => {
      prev?.anchor.setAttribute("aria-expanded", "false");
      return null;
    });
    setPosition(null);
  }, [cancelHide]);

  const scheduleHide = useCallback(() => {
    cancelHide();
    hideTimer.current = window.setTimeout(hide, HIDE_DELAY_MS);
  }, [cancelHide, hide]);

  useEffect(() => {
    if (active) adjustPosition(active.anchor);
  }, [active, adjustPosition]);

  // Event delegation: terms are build-time <button data-glossary> nodes
  // inside the server-rendered HTML, so listen on the container itself.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const termFromEvent = (event: Event): HTMLElement | null => {
      const target = event.target as HTMLElement | null;
      return target?.closest?.<HTMLElement>("[data-glossary]") ?? null;
    };

    const onMouseOver = (event: MouseEvent) => {
      const anchor = termFromEvent(event);
      if (anchor) {
        show(anchor);
      } else {
        // Pointer moved onto ordinary article content: close (unless it
        // is heading straight for the popover or another term — the
        // delay lets those interactions cancel the hide).
        scheduleHide();
      }
    };
    const onMouseOut = (event: MouseEvent) => {
      const anchor = termFromEvent(event);
      const related = event.relatedTarget as Node | null;
      if (anchor && (!related || !anchor.contains(related))) scheduleHide();
    };
    const onFocusIn = (event: FocusEvent) => {
      const anchor = termFromEvent(event);
      if (anchor) show(anchor);
    };
    const onClick = (event: MouseEvent) => {
      const anchor = termFromEvent(event);
      // Touch/keyboard activation toggles; a tap anywhere else closes.
      if (anchor) show(anchor);
      else hide();
    };
    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        !target.closest?.("[data-glossary]") &&
        !target.closest?.("[data-glossary-popover]")
      ) {
        hide();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const anchor = active?.anchor;
        hide();
        anchor?.focus();
      }
    };
    const onScrollOrResize = () => hide();

    container.addEventListener("mouseover", onMouseOver);
    container.addEventListener("mouseout", onMouseOut);
    container.addEventListener("focusin", onFocusIn);
    container.addEventListener("click", onClick);
    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("scroll", onScrollOrResize, { capture: true, passive: true });

    return () => {
      container.removeEventListener("mouseover", onMouseOver);
      container.removeEventListener("mouseout", onMouseOut);
      container.removeEventListener("focusin", onFocusIn);
      container.removeEventListener("click", onClick);
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("scroll", onScrollOrResize, { capture: true });
    };
  }, [active, hide, scheduleHide, show]);

  return (
    <>
      <div
        ref={containerRef}
        className="blog-details px-6 py-10 sm:px-10"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {active && term && position &&
        createPortal(
          <div
            ref={popoverRef}
            data-glossary-popover
            role="dialog"
            aria-label={term.label[locale]}
            className="fixed z-50 max-w-[min(360px,calc(100vw-16px))] rounded-xl border border-line bg-paper-light p-4 shadow-xl"
            style={{ top: position.top, left: position.left, width: POPOVER_WIDTH }}
            onMouseEnter={cancelHide}
            onMouseLeave={scheduleHide}
          >
            <p className="micro-label text-ink">{term.label[locale]}</p>
            <p className="mt-2 text-sm leading-relaxed text-charcoal">
              {term.definition[locale]}
            </p>
          </div>,
          document.body,
        )}
    </>
  );
}
