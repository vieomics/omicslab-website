"use client";

import { PropsWithChildren, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { HYDRATION_FLAG } from "@/utils/chunkReload";

export default function Providers({ children }: PropsWithChildren) {
  // Lets the inline ChunkLoadGuard know that an error boundary is available.
  useEffect(() => {
    (window as unknown as Record<string, unknown>)[HYDRATION_FLAG] = true;
  }, []);

  return (
    <>
      <Toaster />
      {children}
    </>
  );
}
