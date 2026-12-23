"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "@/components/SmoothScrollProvider";
import { LazySection } from "@/components/LazySection";
import { HeroSection } from "@/features/hero/hero-section";
import { Footer } from "@/features/home/components/footer";
import { Header } from "./components/header";
import { AiChatLauncher } from "@/features/aiChat/ai-chat-launcher";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const AboutSection = dynamic(
  () => import("@/features/about").then((mod) => mod.AboutSection)
);
const SkillsSection = dynamic(
  () => import("@/features/skills").then((mod) => mod.SkillsSection)
);
const ExperienceSection = dynamic(
  () => import("@/features/experience").then((mod) => mod.ExperienceSection)
);
const ProjectsSection = dynamic(
  () => import("@/features/projects").then((mod) => mod.ProjectsSection)
);
const CertificationsSection = dynamic(
  () => import("@/features/certifications/components/certifications-section").then((mod) => mod.CertificationsSection)
);
const EducationSection = dynamic(
  () => import("@/features/education").then((mod) => mod.EducationSection)
);
const ResumeSection = dynamic(
  () => import("@/features/resume").then((mod) => mod.ResumeSection)
);
const ContactSection = dynamic(
  () => import("@/features/contact").then((mod) => mod.ContactSection)
);

export function HomePage() {
  const mainRef = useRef<HTMLElement>(null);
  const lenisRef = useLenis();

  // Boundary-aware full-section slide transitions on wheel
  useEffect(() => {
    if (!mainRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let isTransitioning = false;
    let safetyTimer: ReturnType<typeof setTimeout> | undefined;

    const getOuterEl = (section: HTMLElement) =>
      section.parentElement?.classList.contains("pin-spacer")
        ? section.parentElement
        : section;

    const unlockAfterDelay = (ms: number) => {
      if (safetyTimer) clearTimeout(safetyTimer);
      safetyTimer = setTimeout(() => {
        isTransitioning = false;
      }, ms);
    };

    const handleWheel = (e: WheelEvent) => {
      const lenis = lenisRef?.current;
      if (!lenis) return;
      if (e.ctrlKey || e.metaKey) return;
      if (Math.abs(e.deltaY) < 4) return;

      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-lenis-prevent]")) return;

      if (isTransitioning) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      if (!mainRef.current) return;
      const sections = Array.from(
        mainRef.current.querySelectorAll<HTMLElement>(".scene-section")
      );
      if (sections.length === 0) return;

      const vh = window.innerHeight;
      const midY = vh * 0.5;
      const goingDown = e.deltaY > 0;
      const tolerance = 14;

      // Locate the topmost section currently occupying the viewport center
      let currentIdx = -1;
      for (let i = sections.length - 1; i >= 0; i--) {
        const rect = getOuterEl(sections[i]).getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= midY) {
          currentIdx = i;
          break;
        }
      }

      if (currentIdx === -1) return;

      const currentSection = sections[currentIdx];
      const currentRect = getOuterEl(currentSection).getBoundingClientRect();

      // Never intercept while scrubbing inside an active pinned ScrollTrigger
      const hasActiveInnerPin = ScrollTrigger.getAll().some(
        (st) =>
          st.pin &&
          st.isActive &&
          st.trigger &&
          currentSection.contains(st.trigger as Node) &&
          st.progress > 0.01 &&
          st.progress < 0.99
      );
      if (hasActiveInnerPin) return;

      const atBottom = currentRect.bottom <= vh + tolerance;
      const atTop = currentRect.top >= -tolerance;

      if (goingDown && atBottom && currentIdx < sections.length - 1) {
        const nextOuter = getOuterEl(sections[currentIdx + 1]);
        const targetY = Math.round(window.scrollY + nextOuter.getBoundingClientRect().top);

        e.preventDefault();
        e.stopPropagation();
        isTransitioning = true;
        unlockAfterDelay(1600);

        lenis.scrollTo(targetY, {
          duration: 1.45,
          lock: true,
          force: true,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          onComplete: () => {
            unlockAfterDelay(90);
          },
        });
      } else if (!goingDown && atTop && currentIdx > 0) {
        const prevOuter = getOuterEl(sections[currentIdx - 1]);
        const prevRect = prevOuter.getBoundingClientRect();
        const targetY =
          prevRect.height <= vh + tolerance
            ? Math.round(window.scrollY + prevRect.top)
            : Math.round(window.scrollY + prevRect.bottom - vh);

        e.preventDefault();
        e.stopPropagation();
        isTransitioning = true;
        unlockAfterDelay(1600);

        lenis.scrollTo(targetY, {
          duration: 1.45,
          lock: true,
          force: true,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          onComplete: () => {
            unlockAfterDelay(90);
          },
        });
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false, capture: true });
    return () => {
      window.removeEventListener("wheel", handleWheel, { capture: true });
      if (safetyTimer) clearTimeout(safetyTimer);
    };
  }, [lenisRef]);

  useGSAP(
    () => {
      if (!mainRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stackTriggers = new Map<HTMLElement, ScrollTrigger>();

        const syncStackedSections = () => {
          if (!mainRef.current) return;
          const items = gsap.utils.toArray<HTMLElement>(
            ".scene-stack-item",
            mainRef.current
          );

          items.forEach((item, i) => {
            const z = 10 + i * 2;
            item.style.zIndex = String(z);
            if (item.parentElement?.classList.contains("pin-spacer")) {
              item.parentElement.style.zIndex = String(z);
            }

            // Pin each permanent wrapper at its bottom so the next card slides up over it
            if (
              i < items.length - 1 &&
              item.dataset.stackSkip !== "true" &&
              !stackTriggers.has(item)
            ) {
              const st = ScrollTrigger.create({
                id: `section-stack-${item.dataset.sectionId || i}`,
                trigger: item,
                start: "bottom bottom",
                end: () => `+=${window.innerHeight}`,
                pin: true,
                pinSpacing: false,
                refreshPriority: -1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              });
              stackTriggers.set(item, st);
            }

            // Dim the previous section as the next section card slides up over it
            const nextItem = items[i + 1];
            const dimOverlay = item.querySelector<HTMLElement>(":scope > .scene-dim-overlay");
            if (nextItem && dimOverlay && !dimOverlay.dataset.dimBound) {
              dimOverlay.dataset.dimBound = "true";
              gsap.fromTo(
                dimOverlay,
                { opacity: 0 },
                {
                  opacity: 0.36,
                  ease: "none",
                  immediateRender: false,
                  scrollTrigger: {
                    trigger: nextItem,
                    start: "top bottom",
                    end: "top top",
                    scrub: true,
                    refreshPriority: -2,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }
          });

          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        };

        syncStackedSections();

        let refreshTimer: ReturnType<typeof setTimeout> | undefined;
        const observer = new MutationObserver(() => {
          if (refreshTimer) clearTimeout(refreshTimer);
          refreshTimer = setTimeout(() => {
            ScrollTrigger.refresh();
          }, 150);
        });

        if (mainRef.current) {
          observer.observe(mainRef.current, { childList: true, subtree: true });
        }

        return () => {
          observer.disconnect();
          if (refreshTimer) clearTimeout(refreshTimer);
          stackTriggers.forEach((st) => st.kill());
          stackTriggers.clear();
        };
      });

      return () => mm.revert();
    },
    { scope: mainRef }
  );

  return (
    <main
      id="main-content"
      ref={mainRef}
      className="relative bg-surface-secondary selection:bg-emerald-500/20 selection:text-emerald-950"
    >
      {/* ── Persistent Floating HUD Navigation ── */}
      <Header />

      {/* ── Scene 01: Hero Scene ── */}
      <div className="scene-stack-item relative" data-section-id="hero">
        <HeroSection />
        <div className="scene-dim-overlay pointer-events-none absolute inset-0 z-40 bg-slate-950 opacity-0" aria-hidden="true" />
      </div>

      {/* ── Scene 02: About Scene ── */}
      <div className="scene-stack-item relative" data-section-id="about">
        <LazySection id="about">
          <AboutSection />
        </LazySection>
        <div className="scene-dim-overlay pointer-events-none absolute inset-0 z-40 bg-slate-950 opacity-0" aria-hidden="true" />
      </div>

      {/* ── Scene 03: Skills Scene ── */}
      <div className="scene-stack-item relative" data-section-id="skills" data-stack-skip="true">
        <LazySection id="skills">
          <SkillsSection />
        </LazySection>
        <div className="scene-dim-overlay pointer-events-none absolute inset-0 z-40 bg-slate-950 opacity-0" aria-hidden="true" />
      </div>

      {/* ── Scene 04: Experience Scrollytelling Timeline ── */}
      <div className="scene-stack-item relative" data-section-id="experience">
        <LazySection id="experience">
          <ExperienceSection />
        </LazySection>
        <div className="scene-dim-overlay pointer-events-none absolute inset-0 z-40 bg-slate-950 opacity-0" aria-hidden="true" />
      </div>

      {/* ── Scene 05: Projects Horizontal Showcase ── */}
      <div className="scene-stack-item relative" data-section-id="projects">
        <LazySection id="projects">
          <ProjectsSection />
        </LazySection>
        <div className="scene-dim-overlay pointer-events-none absolute inset-0 z-40 bg-slate-950 opacity-0" aria-hidden="true" />
      </div>

      {/* ── Scene 06: Certifications Gallery ── */}
      <div className="scene-stack-item relative" data-section-id="certificates">
        <LazySection id="certificates">
          <CertificationsSection />
        </LazySection>
        <div className="scene-dim-overlay pointer-events-none absolute inset-0 z-40 bg-slate-950 opacity-0" aria-hidden="true" />
      </div>

      {/* ── Scene 07: Education Timeline ── */}
      <div className="scene-stack-item relative" data-section-id="education">
        <LazySection id="education">
          <EducationSection />
        </LazySection>
        <div className="scene-dim-overlay pointer-events-none absolute inset-0 z-40 bg-slate-950 opacity-0" aria-hidden="true" />
      </div>

      {/* ── Scene 08: Resume Showcase ── */}
      <div className="scene-stack-item relative" data-section-id="resume">
        <LazySection id="resume">
          <ResumeSection />
        </LazySection>
        <div className="scene-dim-overlay pointer-events-none absolute inset-0 z-40 bg-slate-950 opacity-0" aria-hidden="true" />
      </div>

      {/* ── Final Scene: Contact & Connect ── */}
      <div className="scene-stack-item relative" data-section-id="contact">
        <LazySection id="contact">
          <ContactSection />
        </LazySection>
      </div>

      {/* ── Persistent Floating AI Chat Assistant ── */}
      <AiChatLauncher />

      {/* ── Footer ── */}
      <Footer />
    </main>
  );
}
