"use client";

import { useEffect, useState } from "react";
import {
  isChunkLoadError,
  readFailedAsset,
  reloadOncePerWindow,
} from "@/utils/chunkReload";

const styles = {
  body: {
    margin: 0,
    minHeight: "100vh",
    background: "#fafafa",
    color: "#0a0a0a",
    fontFamily:
      'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
  },
  main: {
    width: "100%",
    maxWidth: "520px",
    border: "1px solid #d9d9d9",
    background: "#ffffff",
    padding: "40px 32px",
    textAlign: "center",
  },
  brand: {
    display: "block",
    fontSize: "11px",
    fontWeight: 800,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
  },
  title: {
    margin: "18px 0 0",
    fontSize: "clamp(24px, 5vw, 32px)",
    lineHeight: 1.1,
    fontWeight: 800,
    letterSpacing: "-0.02em",
  },
  text: {
    margin: "16px 0 0",
    fontSize: "14px",
    lineHeight: 1.65,
    color: "#555555",
  },
  actions: {
    marginTop: "28px",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
  },
  button: {
    appearance: "none",
    border: "1px solid #0a0a0a",
    background: "#0a0a0a",
    color: "#fafafa",
    padding: "12px 22px",
    fontSize: "11px",
    fontWeight: 800,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    cursor: "pointer",
  },
  link: {
    color: "#0a0a0a",
    padding: "12px 4px",
    fontSize: "11px",
    fontWeight: 800,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    textDecoration: "underline",
    textUnderlineOffset: "6px",
  },
  digest: {
    margin: "20px 0 0",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: "11px",
    color: "#888888",
  },
  details: {
    marginTop: "28px",
    borderTop: "1px solid #e5e5e5",
    paddingTop: "18px",
    textAlign: "left",
  },
  summary: {
    cursor: "pointer",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#555555",
  },
  pre: {
    margin: "12px 0 0",
    padding: "12px",
    background: "#f4f4f4",
    color: "#333333",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: "11px",
    lineHeight: 1.5,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    userSelect: "text",
    WebkitUserSelect: "text",
  },
  copy: {
    marginTop: "10px",
    appearance: "none",
    border: "1px solid #0a0a0a",
    background: "transparent",
    color: "#0a0a0a",
    padding: "8px 14px",
    fontSize: "10px",
    fontWeight: 800,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    cursor: "pointer",
  },
} as const;

/**
 * Replaces Next.js's bare "Application error" screen. Chunk load failures —
 * the common cause here, because a deployment deletes the previous hashed
 * chunks — reload once by themselves; anything else gets a readable fallback
 * with a manual reload. Rendered outside the root layouts, so the styles are
 * inline and the copy is bilingual.
 */
export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  const [reloading, setReloading] = useState(false);
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isChunkLoadError(error) && reloadOncePerWindow()) {
      setReloading(true);
    }
  }, [error]);

  useEffect(() => {
    const lines = [
      `URL: ${window.location.href}`,
      `Error: ${error.name || "Error"}: ${error.message || "(no message)"}`,
    ];
    const failedAsset = readFailedAsset();
    if (failedAsset) {
      lines.push(`Failed asset: ${failedAsset}`);
    }
    if (error.digest) {
      lines.push(`Digest: ${error.digest}`);
    }
    lines.push(`Agent: ${navigator.userAgent}`);
    setDetails(lines.join("\n"));
  }, [error]);

  const copyDetails = async () => {
    try {
      await navigator.clipboard.writeText(details);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable; the text below can still be selected by hand.
    }
  };

  return (
    <html lang="vi">
      <body style={styles.body}>
        <meta name="robots" content="noindex" />
        <main style={styles.main}>
          <span style={styles.brand}>Omicslab</span>
          <h1 style={styles.title}>
            {reloading ? "Đang tải lại trang…" : "Trang không tải được"}
          </h1>
          <p style={styles.text}>
            {reloading
              ? "Đang tải lại trang với phiên bản mới nhất. | Reloading the page with the latest version."
              : "Trang không tải được. Vui lòng tải lại trang để thử lại. | The page could not load. Please reload to try again."}
          </p>
          <div style={styles.actions}>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={styles.button}
            >
              Tải lại / Reload
            </button>
            <a href="/" style={styles.link}>
              Trang chủ / Home
            </a>
          </div>
          {error.digest ? (
            <p style={styles.digest}>Mã lỗi / Error code: {error.digest}</p>
          ) : null}
          {details ? (
            <details style={styles.details}>
              <summary style={styles.summary}>
                Chi tiết lỗi / Error details
              </summary>
              <pre style={styles.pre}>{details}</pre>
              <button type="button" onClick={copyDetails} style={styles.copy}>
                {copied ? "Đã sao chép / Copied" : "Sao chép / Copy"}
              </button>
            </details>
          ) : null}
        </main>
      </body>
    </html>
  );
}
