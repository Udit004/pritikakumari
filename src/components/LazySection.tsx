"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const SECTION_ORDER = [
  "hero",
  "about",
  "skills",
  "experience",
  "projects",
  "certificates",
  "education",
  "resume",
  "contact",
];

interface LazySectionProps {
  id: string;
  children: ReactNode;
  minHeight?: string;
}

export function LazySection({
  id,
  children,
  minHeight = "100svh",
}: LazySectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVisible) return;

    const shouldRevealForTarget = (targetId: string) => {
      if (!targetId) return false;
      if (targetId === id) return true;
      const targetIdx = SECTION_ORDER.indexOf(targetId);
      const selfIdx = SECTION_ORDER.indexOf(id);
      return targetIdx !== -1 && selfIdx !== -1 && selfIdx <= targetIdx;
    };

    const initialHash = window.location.hash.replace("#", "");
    if (shouldRevealForTarget(initialHash)) {
      queueMicrotask(() => setIsVisible(true));
      return;
    }

    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (shouldRevealForTarget(hash)) {
        setIsVisible(true);
      }
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.length < 2) return;
      const targetId = href.slice(1);
      if (shouldRevealForTarget(targetId)) {
        setIsVisible(true);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("click", handleAnchorClick, { capture: true });

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      queueMicrotask(() => setIsVisible(true));
      return () => {
        window.removeEventListener("hashchange", handleHashChange);
        document.removeEventListener("click", handleAnchorClick, { capture: true });
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px 0px" }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("click", handleAnchorClick, { capture: true });
    };
  }, [id, isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    const raf = requestAnimationFrame(() => {
      window.dispatchEvent(new Event("lazy-section-mounted"));
    });
    return () => cancelAnimationFrame(raf);
  }, [isVisible]);

  if (isVisible) {
    return <>{children}</>;
  }

  return (
    <div
      id={id}
      ref={containerRef}
      className="scene-section w-full"
      style={{ minHeight }}
      aria-busy="true"
    />
  );
}
