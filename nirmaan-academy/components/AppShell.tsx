"use client";

import { useEffect } from "react";
import { LayoutGroup } from "framer-motion";

type AppShellProps = {
  children: React.ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  useEffect(() => {
    document.body.style.overflow = "";

    const isAndroid = /Android/i.test(navigator.userAgent);
    if (!isAndroid) return;

    const root = document.documentElement;
    const viewport = window.visualViewport;

    const updateViewportOffsets = () => {
      const top = viewport?.offsetTop ?? 0;
      const bottom = viewport
        ? Math.max(0, window.innerHeight - viewport.height - top)
        : 0;

      root.style.setProperty("--android-vv-top", `${top}px`);
      root.style.setProperty("--android-vv-bottom", `${bottom}px`);
    };

    updateViewportOffsets();
    viewport?.addEventListener("resize", updateViewportOffsets);
    viewport?.addEventListener("scroll", updateViewportOffsets);
    window.addEventListener("resize", updateViewportOffsets);
    window.addEventListener("orientationchange", updateViewportOffsets);

    return () => {
      viewport?.removeEventListener("resize", updateViewportOffsets);
      viewport?.removeEventListener("scroll", updateViewportOffsets);
      window.removeEventListener("resize", updateViewportOffsets);
      window.removeEventListener("orientationchange", updateViewportOffsets);
      root.style.removeProperty("--android-vv-top");
      root.style.removeProperty("--android-vv-bottom");
    };
  }, []);

  return (
    <LayoutGroup>
      {children}
    </LayoutGroup>
  );
}
