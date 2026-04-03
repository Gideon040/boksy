"use client";

import { useEffect, useRef, useState, useCallback, RefObject } from "react";

interface UseScrollSectionsOptions {
  containerRef: RefObject<HTMLDivElement | null>;
  numSections: number;
  vh: number;
}

export function useScrollSections({ containerRef, numSections, vh }: UseScrollSectionsOptions) {
  const [activeSection, setActiveSection] = useState(0);
  const [prevSection, setPrevSection] = useState(0);
  const [navSolid, setNavSolid] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !vh) return;

    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const y = container.scrollTop;
        const next = Math.round(y / window.innerHeight);
        setNavSolid(y > 60);
        setActiveSection((prev) => {
          if (next !== prev) setPrevSection(prev);
          return next;
        });
      });
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      container.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [containerRef, vh]);

  const scrollTo = useCallback(
    (index: number) => {
      containerRef.current?.scrollTo({ top: vh * index, behavior: "smooth" });
    },
    [containerRef, vh]
  );

  return { activeSection, prevSection, navSolid, scrollTo };
}
