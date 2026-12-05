"use client";

import { useState, useEffect, useCallback } from "react";

export function useScrollFade(): number {
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    setProgress(Math.min(1, scrollY / vh));
  }, []);

  useEffect(() => {
    let ticking = false;
    let frameId: number | undefined;

    const onScroll = () => {
      if (!ticking) {
        frameId = requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    frameId = requestAnimationFrame(handleScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameId !== undefined) cancelAnimationFrame(frameId);
    };
  }, [handleScroll]);

  return progress;
}
