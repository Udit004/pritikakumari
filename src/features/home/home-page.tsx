"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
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

  useGSAP(
    () => {
      if (!mainRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let refreshTimer: ReturnType<typeof setTimeout> | undefined;
        const scheduleRefresh = () => {
          if (refreshTimer) clearTimeout(refreshTimer);
          refreshTimer = setTimeout(() => {
            ScrollTrigger.sort();
            ScrollTrigger.refresh();
          }, 150);
        };

        window.addEventListener("lazy-section-mounted", scheduleRefresh);

        return () => {
          window.removeEventListener("lazy-section-mounted", scheduleRefresh);
          if (refreshTimer) clearTimeout(refreshTimer);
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
      <HeroSection />

      {/* ── Scene 02: About Scene ── */}
      <LazySection id="about">
        <AboutSection />
      </LazySection>

      {/* ── Scene 03: Skills Scene ── */}
      <LazySection id="skills">
        <SkillsSection />
      </LazySection>

      {/* ── Scene 04: Experience Scrollytelling Timeline ── */}
      <LazySection id="experience">
        <ExperienceSection />
      </LazySection>

      {/* ── Scene 05: Projects Horizontal Showcase ── */}
      <LazySection id="projects">
        <ProjectsSection />
      </LazySection>

      {/* ── Scene 06: Certifications Gallery ── */}
      <LazySection id="certificates">
        <CertificationsSection />
      </LazySection>

      {/* ── Scene 07: Education Timeline ── */}
      <LazySection id="education">
        <EducationSection />
      </LazySection>

      {/* ── Scene 08: Resume Showcase ── */}
      <LazySection id="resume">
        <ResumeSection />
      </LazySection>

      {/* ── Final Scene: Contact & Connect ── */}
      <LazySection id="contact">
        <ContactSection />
      </LazySection>

      {/* ── Persistent Floating AI Chat Assistant ── */}
      <AiChatLauncher />

      {/* ── Footer ── */}
      <Footer />
    </main>
  );
}
