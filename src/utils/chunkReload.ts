/**
 * A deployment replaces every hashed file under `/_next/static`, while GitHub
 * Pages lets a browser keep the previous HTML for up to ten minutes. A visitor
 * who navigates during that window asks for a chunk that no longer exists, and
 * Next.js then replaces the page with its generic "Application error" screen.
 * A failed request on an unstable mobile connection has the same effect.
 *
 * These helpers let the site recover the way a manual reload does: fetch the
 * document again, which brings the current HTML and the current asset hashes.
 * The cooldown is stored in `sessionStorage`, so a deployment that is still
 * unreachable cannot turn the recovery into a reload loop.
 */
export const CHUNK_RELOAD_KEY = "omicslab:chunk-reload";

export const CHUNK_RELOAD_COOLDOWN_MS = 15_000;

/**
 * The asset whose request failed, kept so the fallback can show what the
 * browser was missing when the page broke.
 */
export const FAILED_ASSET_KEY = "omicslab:failed-asset";

/**
 * Set once React has hydrated the page. Before that there is no error boundary
 * to catch a failed chunk, so the inline guard has to reload the document
 * itself; afterwards the app's `global-error` boundary handles it.
 */
export const HYDRATION_FLAG = "__omicslabHydrated";

export function recordFailedAsset(url: string): void {
  try {
    window.sessionStorage.setItem(FAILED_ASSET_KEY, url);
  } catch {
    // Diagnostics only; never block recovery on storage.
  }
}

export function readFailedAsset(): string | null {
  try {
    return window.sessionStorage.getItem(FAILED_ASSET_KEY);
  } catch {
    return null;
  }
}

/**
 * A page that hydrated successfully has current assets, so the next failure
 * (for example a later client navigation) may recover again.
 */
export function clearAutoReload(): void {
  try {
    window.sessionStorage.removeItem(CHUNK_RELOAD_KEY);
  } catch {
    // Nothing to clear when storage is unavailable.
  }
}

export function isChunkLoadError(error: unknown): boolean {
  if (!error || typeof error !== "object") {
    return false;
  }

  const { name, message } = error as { name?: string; message?: string };
  return /ChunkLoadError|Failed to load chunk|Loading (CSS )?chunk|from module/i.test(
    `${name ?? ""} ${message ?? ""}`,
  );
}

/**
 * Returns true only when an automatic reload is safe: `sessionStorage` can
 * record the attempt, and the previous one is older than the cooldown. When
 * storage is blocked we do not reload at all, because the guard could not
 * survive the reload and would loop.
 */
export function canAutoReload(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const last = Number(window.sessionStorage.getItem(CHUNK_RELOAD_KEY) ?? 0);
    return Date.now() - last >= CHUNK_RELOAD_COOLDOWN_MS;
  } catch {
    return false;
  }
}

export function markAutoReload(): void {
  try {
    window.sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()));
  } catch {
    // Storage is unavailable; canAutoReload() already refuses to reload then.
  }
}

/** Reload once and return true, or return false when the guard says no. */
export function reloadOncePerWindow(): boolean {
  if (!canAutoReload()) {
    return false;
  }

  markAutoReload();
  window.location.reload();
  return true;
}
