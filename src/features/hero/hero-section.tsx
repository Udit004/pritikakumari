"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { heroData } from "./data";
import { FileText, Briefcase, Users, BarChart2, ExternalLink, ArrowRight } from "lucide-react";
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

export function HeroSection() {
    const [titleIndex, setTitleIndex] = useState(0);
    const containerRef = useRef<HTMLElement>(null);
    const leftExitRef = useRef<HTMLDivElement>(null);
    const rightExitRef = useRef<HTMLDivElement>(null);
    const spotlightRef = useRef<HTMLDivElement>(null);
    const { play } = useSound();

    useSectionTracking("hero");

    useGSAP(() => {
        // Professional GSAP entrance animation for text content
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(".hero-left-elem", 
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, stagger: 0.15 }
        );


        // Reel animation for FileText icon
        const fileTl = gsap.timeline({ repeat: -1, delay: 2 });
        fileTl.to(".cta-file-icon", { y: -30, duration: 0.4, ease: "power2.in" })
              .set(".cta-file-icon", { y: 30 })
              .to(".cta-file-icon", { y: 0, duration: 0.5, ease: "back.out(1.5)" })
              .to({}, { duration: 3 }); // Pause before repeating

        // Left-right animation for ExternalLink icon
        gsap.to(".cta-external-icon", {
            x: 4,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1.7
        });

        // Magnetic cursor-follow effect & ambient spotlight (fine pointers & motion enabled only)
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            if (leftExitRef.current) {
                gsap.fromTo(
                    leftExitRef.current,
                    { y: 0, scale: 1, opacity: 1 },
                    {
                        y: -36,
                        scale: 0.96,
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
                        y: -72,
                        scale: 1.03,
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
            const buttons = gsap.utils.toArray<HTMLElement>(".hero-cta-magnetic", containerRef.current);
            const cleanups: Array<() => void> = [];

            const sectionEl = containerRef.current;
            const spotlightEl = spotlightRef.current;
            if (sectionEl && spotlightEl) {
                gsap.set(spotlightEl, { xPercent: -50, yPercent: -50, opacity: 0 });
                const spotX = gsap.quickTo(spotlightEl, "x", { duration: 0.55, ease: "power3.out" });
                const spotY = gsap.quickTo(spotlightEl, "y", { duration: 0.55, ease: "power3.out" });
                let sectionRect: DOMRect | null = null;
                let isSpotlightVisible = false;

                const showSpotlight = (e: PointerEvent) => {
                    if (!sectionRect) sectionRect = sectionEl.getBoundingClientRect();
                    spotX(e.clientX - sectionRect.left);
                    spotY(e.clientY - sectionRect.top);
                    if (!isSpotlightVisible) {
                        isSpotlightVisible = true;
                        gsap.to(spotlightEl, { opacity: 1, duration: 0.35, ease: "power2.out", overwrite: "auto" });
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
                    gsap.to(spotlightEl, { opacity: 0, duration: 0.35, ease: "power2.out", overwrite: "auto" });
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
                const innerXTo = inner ? gsap.quickTo(inner, "x", { duration: 0.35, ease: "power3.out" }) : null;
                const innerYTo = inner ? gsap.quickTo(inner, "y", { duration: 0.35, ease: "power3.out" }) : null;
                let rect: DOMRect | null = null;
                const outerStrength = 0.25;
                const innerStrength = 0.14;

                const onPointerEnter = () => {
                    rect = btn.getBoundingClientRect();
                    gsap.to(btn, { scale: 1.04, duration: 0.25, ease: "back.out(1.7)", overwrite: "auto" });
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
                    gsap.to(btn, { scale: 1, duration: 0.45, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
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
    }, { scope: containerRef });

    useGSAP(() => {
        const chars = gsap.utils.toArray(".reveal-char");
        
        if (chars.length === 0) return;

        const tl = gsap.timeline();
        
        tl.fromTo(chars, 
            { y: 20, opacity: 0, rotationX: -90 },
            { y: 0, opacity: 1, rotationX: 0, duration: 0.4, stagger: 0.04, ease: "back.out(2)" }
        )
        .to({}, { duration: 1.8 }) // Pause to read
        .to(chars, 
            { y: -20, opacity: 0, rotationX: 90, duration: 0.3, stagger: 0.02, ease: "power2.in" }
        )
        .call(() => {
            setTitleIndex(prev => (prev + 1) % heroData.titleRotations.length);
        });

    }, { dependencies: [titleIndex], scope: containerRef });

    const leftPanel = (
        <>
            {/* Badge */}
            <div className="hero-left-elem group inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 backdrop-blur-md mt-2 px-4 py-1.5 shadow-sm transition-colors hover:bg-emerald-500/15">
                <span className="relative flex h-2.5 w-2.5">
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                    HR Professional
                </p>
            </div>

            {/* Headings */}
            <div className="hero-left-elem mt-4 space-y-3">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-950 drop-shadow-sm">
                    <span className="text-slate-950">
                        {heroData.name}
                    </span>
                </h1>
                <h2 className="text-lg sm:text-2xl font-semibold max-w-xl perspective-1000">
                    <span className="inline-flex flex-wrap min-h-[1.5em] text-emerald-600 overflow-hidden py-1 drop-shadow-sm">
                        {heroData.titleRotations[titleIndex].split("").map((char, idx) => (
                            <span key={`${titleIndex}-${idx}`} className="reveal-char inline-block whitespace-pre origin-bottom">
                                {char}
                            </span>
                        ))}
                    </span>
                </h2>
            </div>

            {/* Description - Subtitle removed to avoid text repetition */}
            <p className="hero-left-elem mt-5 text-base sm:text-lg text-slate-600 max-w-lg leading-relaxed font-medium">
                {heroData.description}
            </p>

            {/* CTA Buttons */}
            <div className="hero-left-elem mt-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center w-full max-w-sm sm:max-w-none">
                <Link
                    href="#resume"
                    onClick={() => {
                        play("heroPrimary");
                        trackEvent("click_view_resume", { section: "hero" });
                    }}
                    className="hero-cta-primary hero-cta-magnetic will-change-transform group relative inline-flex w-full sm:w-auto items-center justify-center overflow-hidden rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                    <span className="hero-cta-magnetic-inner inline-flex items-center justify-center gap-2 will-change-transform">
                        <FileText className="cta-file-icon text-emerald-400 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="text-emerald-400">{heroData.cta.primary}</span>
                        <ArrowRight className="h-4 w-4 text-emerald-400 transition-transform group-hover:translate-x-1" aria-hidden="true" />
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
                    className="hero-cta-secondary hero-cta-magnetic will-change-transform group inline-flex w-full sm:w-auto items-center justify-center rounded-full border-2 border-slate-900 bg-white/60 backdrop-blur-sm px-7 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:bg-white hover:text-emerald-700"
                >
                    <span className="hero-cta-magnetic-inner inline-flex items-center justify-center gap-2 will-change-transform">
                        <ExternalLink className="cta-external-icon h-4 w-4 transition-colors group-hover:text-emerald-600 shrink-0" aria-hidden="true" />
                        {heroData.cta.secondary}
                    </span>
                </Link>
            </div>

            {/* Stats */}
            <div className="hero-left-elem mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-slate-200/80 pt-6">
                {heroData.stats.map((stat, idx) => {
                    const Icons = [Briefcase, Users, BarChart2];
                    const Icon = Icons[idx] || Briefcase;
                    return (
                        <div key={idx} className="flex flex-col gap-2">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100/80 text-emerald-600 shrink-0">
                                    <Icon className="h-5 w-5" />
                                </div>
                                <span className="text-xl lg:text-2xl font-bold text-slate-900 leading-tight">{stat.value}</span>
                            </div>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-tight">{stat.label}</span>
                        </div>
                    );
                })}
            </div>
        </>
    );

    const rightPanel = (
        <div className="relative z-10 h-full w-full flex items-center justify-center">
            <Image
                src="/assests/images/hero/heroImage.png"
                alt={`${heroData.name} - Professional Overview`}
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 48vw, (min-width: 640px) 60vw, 340px"
                fill
                className="object-contain object-center"
            />
        </div>
    );

    return (
        <section
            id="hero"
            ref={containerRef}
            className="scene-section isolate group/hero relative w-full min-h-[100svh] overflow-x-clip bg-[#f8faf9] flex items-center justify-center pt-24 pb-16 lg:pt-28 lg:pb-20"
        >
            {/* Cursor-following ambient emerald spotlight */}
            <div
                ref={spotlightRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-0 hidden h-[460px] w-[460px] rounded-full opacity-0 blur-[70px] lg:block will-change-transform"
                style={{
                    background:
                        "radial-gradient(circle, rgba(16, 185, 129, 0.32) 0%, rgba(52, 211, 153, 0.14) 45%, transparent 72%)",
                }}
            />

            <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 relative z-10 lg:min-h-full">
                <div className="relative flex min-h-[calc(100svh-7rem)] flex-col justify-center gap-10 lg:gap-0">
                    <div className="absolute inset-y-6 right-0 -z-10 hidden w-[72vw] rounded-[3rem] bg-[radial-gradient(circle_at_18%_24%,rgba(167,243,208,0.38),transparent_34%),radial-gradient(circle_at_82%_28%,rgba(186,230,253,0.42),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.75),rgba(240,249,255,0.38))] blur-3xl lg:block" />

                    <div className="pointer-events-none relative z-10 w-full lg:absolute lg:-right-8 lg:top-1/2 lg:w-[76%] lg:-translate-y-1/2">
                        <div
                            ref={rightExitRef}
                            className="relative mx-auto h-[40vh] w-full max-w-170 sm:h-[46vh] lg:ml-30 lg:mr-0 lg:h-[72vh] lg:max-h-[640px] lg:max-w-200 will-change-transform"
                        >
                            <div className="absolute -left-6 top-10 hidden h-28 w-28 rounded-full bg-emerald-300/30 blur-3xl lg:block" />
                            <div className="absolute -right-8 bottom-12 hidden h-36 w-36 rounded-full bg-sky-300/30 blur-3xl lg:block" />
                            {rightPanel}
                        </div>
                    </div>

                    <div
                        ref={leftExitRef}
                        className="relative z-20 w-full max-w-2xl bg-transparent p-0 sm:max-w-3xl lg:max-w-[54%] lg:pr-10 will-change-transform"
                    >
                        {leftPanel}
                    </div>
                </div>
            </div>
        </section>
    );
}