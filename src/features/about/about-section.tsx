"use client";

import { useEffect, useRef, useState } from "react";
import { aboutData } from "./data";
import Image from "next/image";
import { BarChart2, X, CheckCircle, Expand, Briefcase, Cpu, Sparkles } from "lucide-react";
import { useSectionTracking } from "@/hooks/useSectionTracking";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { useSound } from "@/components/SoundProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const expertiseIcons = [Briefcase, Cpu, Sparkles];

export function AboutSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const imageWrapperRef = useRef<HTMLDivElement>(null);
    const [isImageOpen, setIsImageOpen] = useState(false);
    const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
    const { play } = useSound();

    const paragraphs = aboutData.summary.split("\n\n");
    const activeExpertise = aboutData.expertise[activeCategoryIdx] ?? aboutData.expertise[0];

    useSectionTracking("about");

    useEffect(() => {
        if (!isImageOpen) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsImageOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isImageOpen]);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            // Entrance sequence
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                },
            });

            tl.from(".about-badge", {
                opacity: 0,
                y: 25,
                duration: 0.6,
                ease: "power3.out",
            })
            .from(".about-heading", {
                opacity: 0,
                y: 30,
                duration: 0.7,
                ease: "power3.out",
            }, "-=0.4")
            .from(".about-paragraph", {
                opacity: 0,
                y: 20,
                duration: 0.6,
                stagger: 0.15,
                ease: "power2.out",
            }, "-=0.3")
            .from(".about-expertise-panel", {
                opacity: 0,
                y: 16,
                duration: 0.5,
                ease: "power2.out",
            }, "-=0.2");

            // Profile composition entry
            gsap.from(imageWrapperRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                },
                opacity: 0,
                scale: 0.88,
                x: 40,
                duration: 1.1,
                ease: "power3.out",
            });

            // Floating badge reveal
            gsap.from(".floating-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 65%",
                    toggleActions: "play none none reverse",
                },
                opacity: 0,
                x: 30,
                y: 20,
                duration: 0.8,
                ease: "back.out(1.7)",
                delay: 0.3,
            });

            // Subtle parallax movement on the portrait while scrolling through section
            if (imageWrapperRef.current) {
                gsap.to(imageWrapperRef.current, {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1.2,
                    },
                    y: -25,
                    ease: "none",
                });
            }
        });

        return () => mm.revert();
    }, { scope: sectionRef });

    return (
        <section
            id="about"
            ref={sectionRef}
            className="scene-section relative w-full min-h-[100svh] flex items-center justify-center py-20 lg:py-24"
        >
            <style>{`
                @keyframes about-ring-spin {
                    to { transform: rotate(360deg); }
                }
                @keyframes about-glow-breathe {
                    0%, 100% { opacity: 0.35; transform: scale(1.06); }
                    50%       { opacity: 0.65; transform: scale(1.12); }
                }
                .about-ring-spin    { animation: about-ring-spin 10s linear infinite; }
                .about-glow-breathe { animation: about-glow-breathe 4s ease-in-out infinite; }
                @media (prefers-reduced-motion: reduce) {
                    .about-ring-spin, .about-glow-breathe { animation: none !important; }
                }
            `}</style>

            {/* Ambient depth gradients */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                    background:
                        "radial-gradient(ellipse 65% 55% at 80% 50%, rgba(16,185,129,0.08) 0%, transparent 68%)," +
                        "radial-gradient(ellipse 45% 40% at 18% 70%, rgba(45,90,108,0.06) 0%, transparent 60%)",
                }}
            />

            <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 relative z-10 flex flex-col justify-center h-full max-h-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

                    {/* Left Column — Text Intro */}
                    <div className="lg:col-span-7 flex flex-col justify-center space-y-4 sm:space-y-5 order-2 lg:order-1">
                        <div className="about-badge w-fit">
                            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/15 backdrop-blur-md px-4 py-1.5 shadow-xs">
                                <span className="relative flex h-2 w-2">
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                                </span>
                                <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                                    About Me
                                </span>
                            </div>
                        </div>

                        <div className="about-heading space-y-3">
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
                                Delivering Purposeful HR &amp; People Operations
                            </h2>
                            <div className="flex items-center gap-2">
                                <div className="w-12 h-1 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300" />
                                <div className="w-5 h-1 rounded-full bg-emerald-200" />
                            </div>
                            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-emerald-700">
                                Who I Am &amp; What Drives Me
                            </p>
                        </div>

                        <div className="space-y-3 max-w-xl text-slate-600 font-medium leading-relaxed">
                            {paragraphs.map((p, i) => (
                                <p
                                    key={i}
                                    className={`about-paragraph text-sm sm:text-base ${
                                        i === 0
                                            ? "text-slate-900 font-semibold leading-relaxed"
                                            : "text-slate-600 leading-relaxed"
                                    }`}
                                >
                                    {p}
                                </p>
                            ))}
                        </div>

                        <div className="about-expertise-panel pt-2 max-w-xl rounded-2xl border border-emerald-200/60 bg-white/80 backdrop-blur-md p-4 shadow-sm">
                            <div
                                role="tablist"
                                aria-label="Areas of expertise"
                                className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-3 mb-3"
                            >
                                {aboutData.expertise.map((group, idx) => {
                                    const Icon = expertiseIcons[idx] ?? Sparkles;
                                    const isActive = idx === activeCategoryIdx;
                                    return (
                                        <button
                                            key={group.category}
                                            type="button"
                                            role="tab"
                                            aria-selected={isActive}
                                            onClick={() => {
                                                setActiveCategoryIdx(idx);
                                                play("nav");
                                            }}
                                            className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                                isActive
                                                    ? "text-emerald-400"
                                                    : "text-slate-600 hover:bg-emerald-50 hover:text-slate-900"
                                            }`}
                                        >
                                            {isActive && (
                                                <motion.span
                                                    layoutId="about-expertise-pill"
                                                    className="absolute inset-0 rounded-full bg-slate-950 shadow-xs"
                                                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                                                />
                                            )}
                                            <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                            <span className="relative z-10">{group.category}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeExpertise.category}
                                    role="tabpanel"
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    transition={{ duration: 0.18, ease: "easeOut" }}
                                    className="flex flex-wrap gap-2"
                                >
                                    {activeExpertise.items.map((item) => (
                                        <div
                                            key={item}
                                            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50/70 border border-emerald-200/70 px-3 py-1.5"
                                        >
                                            <CheckCircle className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                                            <span className="text-xs font-semibold text-slate-800">{item}</span>
                                        </div>
                                    ))}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Right Column — Asymmetric Circular Visual & Stack Badge */}
                    <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
                        <div
                            ref={imageWrapperRef}
                            className="relative flex items-center justify-center group/img"
                        >
                            <div
                                aria-hidden="true"
                                className="about-glow-breathe absolute rounded-full pointer-events-none"
                                style={{
                                    inset: "-22%",
                                    background:
                                        "radial-gradient(circle, rgba(16,185,129,0.25) 0%, rgba(16,185,129,0.06) 55%, transparent 75%)",
                                    filter: "blur(24px)",
                                }}
                            />

                            <div
                                aria-hidden="true"
                                className="about-ring-spin absolute rounded-full pointer-events-none"
                                style={{
                                    inset: "-5px",
                                    background:
                                        "conic-gradient(from 0deg, #10b981 0%, #34d399 28%, #a7f3d0 48%, #ffffff 52%, #a7f3d0 56%, #34d399 72%, #10b981 100%)",
                                }}
                            />

                            <div
                                aria-hidden="true"
                                className="absolute rounded-full bg-slate-50 pointer-events-none"
                                style={{ inset: "-1.5px" }}
                            />

                            <button
                                type="button"
                                onClick={() => setIsImageOpen(true)}
                                aria-label="View profile photo in full size"
                                className="relative overflow-hidden rounded-full shadow-2xl shadow-emerald-500/20 transition-transform duration-500 group-hover/img:scale-105 cursor-pointer"
                                style={{
                                    width: "clamp(220px, 28vw, 340px)",
                                    height: "clamp(220px, 28vw, 340px)",
                                }}
                            >
                                <Image
                                    src="/assests/images/about/image.png"
                                    alt={`${aboutData.title} profile`}
                                    fill
                                    loading="lazy"
                                    sizes="(min-width: 1024px) 340px, (min-width: 640px) 28vw, 220px"
                                    className="object-cover object-top"
                                />
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 rounded-full pointer-events-none"
                                    style={{ boxShadow: "inset 0 0 35px 5px rgba(0,0,0,0.12)" }}
                                />
                                <span
                                    aria-hidden="true"
                                    className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover/img:opacity-100 group-focus-visible/img:opacity-100 whitespace-nowrap"
                                >
                                    <Expand className="h-3 w-3 text-emerald-400" />
                                    View photo
                                </span>
                            </button>

                            <div className="floating-card absolute -right-3 bottom-3 sm:-right-6 sm:bottom-4 z-20 cursor-default">
                                <div className="flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-xl border border-emerald-200/70 shadow-xl p-2.5 pr-4">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
                                        <BarChart2 className="h-4 w-4" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                                            Analytics Stack
                                        </p>
                                        <p className="text-xs sm:text-sm font-extrabold text-slate-950 whitespace-nowrap">
                                            Power BI · SQL · Python
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {isImageOpen && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Profile photo preview"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsImageOpen(false)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overscroll-contain cursor-zoom-out"
                    >
                        <button 
                            type="button"
                            className="absolute top-6 right-6 inline-flex h-10 w-10 items-center justify-center text-white/80 hover:text-white transition-colors bg-white/10 rounded-full cursor-pointer"
                            onClick={() => setIsImageOpen(false)}
                            aria-label="Close image preview"
                        >
                            <X className="w-6 h-6" aria-hidden="true" />
                        </button>
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative w-full max-w-2xl aspect-square sm:aspect-auto sm:h-[80vh] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src="/assests/images/about/image.png"
                                alt={`${aboutData.title} profile`}
                                fill
                                className="object-cover object-top"
                                sizes="(max-width: 768px) 100vw, 800px"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
