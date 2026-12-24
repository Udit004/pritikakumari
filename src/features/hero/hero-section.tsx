"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { heroData } from "./data";
import {
    FileText,
    Briefcase,
    Users,
    BarChart2,
    ExternalLink,
    ArrowRight,
    MapPin,
} from "lucide-react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useSectionTracking } from "@/hooks/useSectionTracking";
import { trackEvent } from "@/lib/analytics";
import { useSound } from "@/components/SoundProvider";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const STAT_ICONS = [Briefcase, Users, BarChart2] as const;

export function HeroSection() {
    const [titleIndex, setTitleIndex] = useState(0);
    const containerRef = useRef<HTMLElement>(null);
    const leftExitRef = useRef<HTMLDivElement>(null);
    const rightExitRef = useRef<HTMLDivElement>(null);
    const spotlightRef = useRef<HTMLDivElement>(null);
    const roleRef = useRef<HTMLSpanElement>(null);
    const { play } = useSound();

    useSectionTracking("hero");

    // Entrance, scroll exit, magnetic CTAs, and ambient spotlight — all gated by prefers-reduced-motion
    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                // Single orchestrated entrance sequence (no scattered idle loops)
                gsap.fromTo(
                    ".hero-left-elem",
                    { y: 22, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.75,
                        stagger: 0.1,
                        ease: "power3.out",
                        clearProps: "transform",
                    }
                );

                gsap.fromTo(
                    ".hero-visual-frame",
                    { y: 24, opacity: 0, scale: 0.98 },
                    {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 0.9,
                        delay: 0.15,
                        ease: "power3.out",
                        clearProps: "transform",
                    }
                );

                if (leftExitRef.current) {
                    gsap.fromTo(
                        leftExitRef.current,
                        { y: 0, scale: 1, opacity: 1 },
                        {
                            y: -32,
                            scale: 0.97,
                            opacity: 0.35,
                            ease: "none",
                            immediateRender: false,
                            scrollTrigger: {
                                trigger: containerRef.current,
                                start: "top -20px",
                                end: "bottom top",
                                scrub: 0.8,
                                invalidateOnRefresh: true,
                            },
                        }
                    );
                }

                if (rightExitRef.current) {
                    gsap.fromTo(
                        rightExitRef.current,
                        { y: 0, scale: 1, opacity: 1 },
                        {
                            y: -56,
                            scale: 1.02,
                            opacity: 0.4,
                            ease: "none",
                            immediateRender: false,
                            scrollTrigger: {
                                trigger: containerRef.current,
                                start: "top -20px",
                                end: "bottom top",
                                scrub: 0.8,
                                invalidateOnRefresh: true,
                            },
                        }
                    );
                }
            });

            mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
                const buttons = gsap.utils.toArray<HTMLElement>(
                    ".hero-cta-magnetic",
                    containerRef.current
                );
                const cleanups: Array<() => void> = [];

                const sectionEl = containerRef.current;
                const spotlightEl = spotlightRef.current;
                if (sectionEl && spotlightEl) {
                    gsap.set(spotlightEl, { xPercent: -50, yPercent: -50, opacity: 0 });
                    const spotX = gsap.quickTo(spotlightEl, "x", {
                        duration: 0.55,
                        ease: "power3.out",
                    });
                    const spotY = gsap.quickTo(spotlightEl, "y", {
                        duration: 0.55,
                        ease: "power3.out",
                    });
                    let sectionRect: DOMRect | null = null;
                    let isSpotlightVisible = false;

                    const showSpotlight = (e: PointerEvent) => {
                        if (!sectionRect) sectionRect = sectionEl.getBoundingClientRect();
                        spotX(e.clientX - sectionRect.left);
                        spotY(e.clientY - sectionRect.top);
                        if (!isSpotlightVisible) {
                            isSpotlightVisible = true;
                            gsap.to(spotlightEl, {
                                opacity: 1,
                                duration: 0.35,
                                ease: "power2.out",
                                overwrite: "auto",
                            });
                        }
                    };

                    const onSectionEnter = (e: PointerEvent) => {
                        sectionRect = sectionEl.getBoundingClientRect();
                        showSpotlight(e);
                    };

                    const onSectionMove = (e: PointerEvent) => {
                        showSpotlight(e);
                    };

                    const onSectionLeave = () => {
                        sectionRect = null;
                        isSpotlightVisible = false;
                        gsap.to(spotlightEl, {
                            opacity: 0,
                            duration: 0.35,
                            ease: "power2.out",
                            overwrite: "auto",
                        });
                    };

                    sectionEl.addEventListener("pointerenter", onSectionEnter);
                    sectionEl.addEventListener("pointermove", onSectionMove);
                    sectionEl.addEventListener("pointerleave", onSectionLeave);

                    cleanups.push(() => {
                        sectionEl.removeEventListener("pointerenter", onSectionEnter);
                        sectionEl.removeEventListener("pointermove", onSectionMove);
                        sectionEl.removeEventListener("pointerleave", onSectionLeave);
                    });
                }

                buttons.forEach((btn) => {
                    const inner = btn.querySelector<HTMLElement>(".hero-cta-magnetic-inner");
                    const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
                    const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });
                    const innerXTo = inner
                        ? gsap.quickTo(inner, "x", { duration: 0.35, ease: "power3.out" })
                        : null;
                    const innerYTo = inner
                        ? gsap.quickTo(inner, "y", { duration: 0.35, ease: "power3.out" })
                        : null;
                    let rect: DOMRect | null = null;
                    const outerStrength = 0.22;
                    const innerStrength = 0.12;

                    const onPointerEnter = () => {
                        rect = btn.getBoundingClientRect();
                        gsap.to(btn, {
                            scale: 1.03,
                            duration: 0.25,
                            ease: "back.out(1.7)",
                            overwrite: "auto",
                        });
                    };

                    const onPointerMove = (e: PointerEvent) => {
                        if (!rect) rect = btn.getBoundingClientRect();
                        const offsetX = e.clientX - (rect.left + rect.width / 2);
                        const offsetY = e.clientY - (rect.top + rect.height / 2);
                        xTo(offsetX * outerStrength);
                        yTo(offsetY * outerStrength);
                        innerXTo?.(offsetX * innerStrength);
                        innerYTo?.(offsetY * innerStrength);
                    };

                    const onPointerLeave = () => {
                        rect = null;
                        xTo(0);
                        yTo(0);
                        innerXTo?.(0);
                        innerYTo?.(0);
                        gsap.to(btn, {
                            scale: 1,
                            duration: 0.45,
                            ease: "elastic.out(1, 0.4)",
                            overwrite: "auto",
                        });
                    };

                    btn.addEventListener("pointerenter", onPointerEnter);
                    btn.addEventListener("pointermove", onPointerMove);
                    btn.addEventListener("pointerleave", onPointerLeave);

                    cleanups.push(() => {
                        btn.removeEventListener("pointerenter", onPointerEnter);
                        btn.removeEventListener("pointermove", onPointerMove);
                        btn.removeEventListener("pointerleave", onPointerLeave);
                    });
                });

                return () => {
                    cleanups.forEach((fn) => fn());
                };
            });

            return () => mm.revert();
        },
        { scope: containerRef }
    );

    // Calm, distraction-free vertical crossfade for role rotation (respects reduced motion)
    useGSAP(
        () => {
            const el = roleRef.current;
            if (!el) return;

            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                const tl = gsap.timeline();
                tl.fromTo(
                    el,
                    { y: 10, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" }
                )
                    .to({}, { duration: 3.4 })
                    .to(el, { y: -10, opacity: 0, duration: 0.3, ease: "power2.in" })
                    .call(() => {
                        setTitleIndex((prev) => (prev + 1) % heroData.titleRotations.length);
                    });
            });

            return () => mm.revert();
        },
        { dependencies: [titleIndex], scope: containerRef }
    );

    return (
        <section
            id="hero"
            ref={containerRef}
            aria-label="Introduction"
            className="scene-section isolate group/hero relative w-full min-h-[100svh] overflow-x-clip bg-[#f8faf9] flex items-center pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-20"
        >
            {/* Subtle architectural dot grid for figure-ground depth */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-20 opacity-[0.45]"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                    maskImage:
                        "radial-gradient(ellipse 80% 70% at 50% 45%, #000 40%, transparent 100%)",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 80% 70% at 50% 45%, #000 40%, transparent 100%)",
                }}
            />

            {/* Cursor-following ambient emerald spotlight (desktop fine pointer only) */}
            <div
                ref={spotlightRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-0 hidden h-[460px] w-[460px] rounded-full opacity-0 blur-[75px] lg:block will-change-transform"
                style={{
                    background:
                        "radial-gradient(circle, rgba(16, 185, 129, 0.24) 0%, rgba(52, 211, 153, 0.1) 45%, transparent 72%)",
                }}
            />

            <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 relative z-10">
                {/* 12-column grid: text leads on mobile & desktop for 3-second clarity */}
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
                    {/* Left Column — Identity, Value Proposition, Primary & Secondary CTAs, Proof Strip */}
                    <div
                        ref={leftExitRef}
                        className="relative z-20 lg:col-span-6 flex flex-col items-start will-change-transform"
                    >
                        {/* Grounded credential & location anchor */}
                        <div className="hero-left-elem inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-600/20 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs backdrop-blur-sm">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                            <span>MBA · People &amp; HR Operations</span>
                            <span className="text-slate-300" aria-hidden="true">|</span>
                            <span className="inline-flex items-center gap-1 text-slate-600">
                                <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                                {heroData.location}
                            </span>
                        </div>

                        {/* Primary Visual Hierarchy: Display Serif H1 + Humanist Sans Role */}
                        <div className="hero-left-elem mt-5 space-y-2.5">
                            <h1 className="font-display text-[clamp(2.65rem,5.2vw,4.5rem)] font-bold leading-[1.06] tracking-tight text-slate-950">
                                {heroData.name}
                            </h1>

                            <p className="font-sans text-lg sm:text-2xl font-semibold text-emerald-700 min-h-[1.6em] flex items-center">
                                <span
                                    ref={roleRef}
                                    key={titleIndex}
                                    aria-live="off"
                                    className="inline-block"
                                >
                                    {heroData.titleRotations[titleIndex]}
                                </span>
                                <span className="sr-only">
                                    {" "}
                                    ({heroData.titleRotations.join(", ")})
                                </span>
                            </p>
                        </div>

                        {/* Optimal 50–65ch reading measure */}
                        <p className="hero-left-elem mt-4 max-w-[54ch] font-sans text-base sm:text-[17px] leading-[1.65] text-slate-600 font-normal">
                            {heroData.description}
                        </p>

                        {/* Hick's Law + Von Restorff + Fitts's Law: 1 standout primary CTA, 1 subordinate secondary CTA, 48px+ targets */}
                        <div className="hero-left-elem mt-8 flex flex-col sm:flex-row gap-3.5 items-stretch sm:items-center w-full sm:w-auto">
                            <Link
                                href="#resume"
                                onClick={() => {
                                    play("heroPrimary");
                                    trackEvent("click_view_resume", { section: "hero" });
                                }}
                                className="hero-cta-magnetic will-change-transform group relative inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold !text-white shadow-[0_10px_24px_-8px_rgba(15,23,42,0.45)] transition-colors hover:bg-slate-800"
                            >
                                <span className="hero-cta-magnetic-inner inline-flex items-center justify-center gap-2.5 text-white will-change-transform">
                                    <FileText
                                        className="h-4 w-4 text-emerald-400 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
                                        aria-hidden="true"
                                    />
                                    <span className="text-white">{heroData.cta.primary}</span>
                                    <ArrowRight
                                        className="h-4 w-4 text-emerald-400 transition-transform duration-200 group-hover:translate-x-1"
                                        aria-hidden="true"
                                    />
                                </span>
                            </Link>

                            <Link
                                href={heroData.contact.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => {
                                    play("heroSecondary");
                                    trackEvent("click_linkedin", { section: "hero" });
                                }}
                                className="hero-cta-magnetic will-change-transform group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-full border border-slate-300 bg-white/85 px-7 py-3 text-sm font-semibold text-slate-700 shadow-xs backdrop-blur-sm transition-colors hover:border-emerald-600/50 hover:bg-white hover:text-emerald-800"
                            >
                                <span className="hero-cta-magnetic-inner inline-flex items-center justify-center gap-2 will-change-transform">
                                    <ExternalLink
                                        className="h-4 w-4 text-slate-500 transition-colors group-hover:text-emerald-600 shrink-0"
                                        aria-hidden="true"
                                    />
                                    <span>{heroData.cta.secondary}</span>
                                </span>
                            </Link>
                        </div>

                        {/* Gestalt Common Region & Proximity: clean, unboxed editorial metric strip */}
                        <div className="hero-left-elem mt-10 w-full max-w-2xl border-t border-slate-200/80 pt-6">
                            <dl className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-slate-200/80">
                                {heroData.stats.map((stat, idx) => {
                                    const Icon = STAT_ICONS[idx] || Briefcase;
                                    return (
                                        <div
                                            key={stat.label}
                                            className={`flex items-center gap-3 ${
                                                idx === 0
                                                    ? "sm:pr-5"
                                                    : idx === 1
                                                    ? "sm:px-5"
                                                    : "sm:pl-5"
                                            }`}
                                        >
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-700 ring-1 ring-emerald-500/20">
                                                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                                            </div>
                                            <div className="min-w-0">
                                                <dd className="text-[15px] font-bold text-slate-900 leading-snug tracking-tight">
                                                    {stat.value}
                                                </dd>
                                                <dt className="text-xs font-medium text-slate-500 leading-snug">
                                                    {stat.label}
                                                </dt>
                                            </div>
                                        </div>
                                    );
                                })}
                            </dl>
                        </div>
                    </div>

                    {/* Right Column — Large, borderless 3:2 portrait with soft atmospheric halo & seamless bottom blend */}
                    <div className="relative z-10 lg:col-span-6 flex items-center justify-center lg:justify-end">
                        <div
                            ref={rightExitRef}
                            className="hero-visual-frame relative w-full max-w-[480px] sm:max-w-[560px] lg:max-w-none lg:w-[116%] lg:-mr-10 will-change-transform"
                        >
                            {/* Soft borderless radial halo behind the portrait */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-6 -z-10 rounded-full blur-2xl"
                                style={{
                                    background:
                                        "radial-gradient(circle at 52% 44%, rgba(167, 243, 208, 0.48) 0%, rgba(186, 230, 253, 0.34) 44%, transparent 74%)",
                                }}
                            />
                            <div
                                className="relative w-full"
                                style={{
                                    maskImage:
                                        "linear-gradient(to bottom, #000 0%, #000 92%, transparent 100%)",
                                    WebkitMaskImage:
                                        "linear-gradient(to bottom, #000 0%, #000 92%, transparent 100%)",
                                }}
                            >
                                <Image
                                    src="/assests/images/hero/heroImage.png"
                                    alt={`${heroData.name} - HR Operations Specialist`}
                                    width={1536}
                                    height={1024}
                                    priority
                                    fetchPriority="high"
                                    sizes="(min-width: 1280px) 54vw, (min-width: 1024px) 50vw, (min-width: 640px) 560px, 480px"
                                    className="w-full h-auto object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.08)]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
