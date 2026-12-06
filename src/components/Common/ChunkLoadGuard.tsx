import {
  CHUNK_RELOAD_COOLDOWN_MS,
  CHUNK_RELOAD_KEY,
  FAILED_ASSET_KEY,
  HYDRATION_FLAG,
} from "@/utils/chunkReload";

/**
 * Inline, dependency-free guard rendered in `<head>` before the app bundles.
 *
 * If a `/_next/...` script or stylesheet fails to load (a stale document after
 * a deployment, or a dropped request on a mobile connection), the document is
 * reloaded once so it picks up the current asset hashes. `sessionStorage`
 * records the attempt, so a still-unreachable deployment shows the normal
 * error screen instead of reloading forever. The key and cooldown are shared
 * with `global-error.tsx`, so the two recoveries never fire twice.
 */
export default function ChunkLoadGuard() {
  const script = `(function () {
  var KEY = ${JSON.stringify(CHUNK_RELOAD_KEY)};
  var COOLDOWN = ${JSON.stringify(CHUNK_RELOAD_COOLDOWN_MS)};
  var HYDRATED = ${JSON.stringify(HYDRATION_FLAG)};
  var FAILED = ${JSON.stringify(FAILED_ASSET_KEY)};

  function rememberAsset(url) {
    try {
      window.sessionStorage.setItem(FAILED, url);
    } catch (error) {
      // Diagnostics only.
    }
  }

  function reloadOnce() {
    var now = Date.now();
    try {
      var last = Number(window.sessionStorage.getItem(KEY) || 0);
      if (now - last < COOLDOWN) return;
      window.sessionStorage.setItem(KEY, String(now));
    } catch (error) {
      return;
    }
    window.location.reload();
  }

  window.addEventListener("error", function (event) {
    var target = event.target;
    if (!target || target === window || target === document) return;
    var tag = target.tagName;
    if (tag !== "SCRIPT" && tag !== "LINK") return;
    var url = target.src || target.href || "";
    if (typeof url !== "string" || url.indexOf("/_next/") === -1) return;
    rememberAsset(url);
    // Once hydrated, the app's global-error boundary reloads too, and it does
    // so after the router has committed the destination URL.
    if (window[HYDRATED]) return;
    reloadOnce();
  }, true);
})();`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
