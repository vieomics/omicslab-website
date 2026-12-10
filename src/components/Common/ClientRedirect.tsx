"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Client-side replacement for a retired route. The page also ships a
 * `<meta http-equiv="refresh">` so the redirect still happens without JS.
 */
export default function ClientRedirect({ to }: { to: string }) {
  const router = useRouter();

  useEffect(() => {
    router.replace(to);
  }, [router, to]);

  return null;
}
