"use client";

import { PropsWithChildren, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { clearAutoReload, HYDRATION_FLAG } from "@/utils/chunkReload";

export default function Providers({ children }: PropsWithChildren) {
  // Lets the inline ChunkLoadGuard know that an error boundary is available,
  // and re-arms the one-reload guard now that the page loaded successfully.
  useEffect(() => {
    (window as unknown as Record<string, unknown>)[HYDRATION_FLAG] = true;
    clearAutoReload();
  }, []);

  return (
    <>
      <Toaster />
      {children}
    </>
  );
}
