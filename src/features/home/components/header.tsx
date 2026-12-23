"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useMemo, useRef } from "react";
import {
    UserRound,
    Menu,
    X,
    Home,
    Layers,
    Briefcase,
    LayoutGrid,
    Award,
    GraduationCap,
    FileText,
    ExternalLink,
    ChevronRight,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { SoundToggle } from "@/components/SoundToggle";
import { useSound } from "@/components/SoundProvider";

export function Header() {
    const [activeSection, setActiveSection] = useState("hero");
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { play } = useSound();

    const desktopConnectRef = useRef<HTMLAnchorElement>(null);
    const mobileConnectRef = useRef<HTMLAnchorElement>(null);

    useGSAP(() => {
        gsap.to(".glass-shine", {
            x: "200%",
            duration: 4.5,
            repeat: -1,
            ease: "power2.inOut",
            repeatDelay: 1
        });
    });

    const handleHoverEnter = (ref: React.RefObject<HTMLAnchorElement | null>) => {
        if (ref.current) {
            gsap.to(ref.current, { scale: 1.05, duration: 0.3, ease: "back.out(1.7)" });
            gsap.to(ref.current.querySelector('.connect-icon'), { rotation: 15, duration: 0.3 });
        }
    };

    const handleHoverLeave = (ref: React.RefObject<HTMLAnchorElement | null>) => {
        if (ref.current) {
            gsap.to(ref.current, { scale: 1, duration: 0.3, ease: "power2.out" });
            gsap.to(ref.current.querySelector('.connect-icon'), { rotation: 0, duration: 0.3 });
        }
    };

    const handleConnectClick = (ref: React.RefObject<HTMLAnchorElement | null>) => {
        setActiveSection("contact");
        play("confirm");
        if (ref.current) {
            gsap.fromTo(ref.current,
                { scale: 0.9 },
                { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.3)" }
            );
        }
    };

    const navLinks = useMemo(
        () => [
            { label: "Home", href: "#hero", id: "hero", icon: Home },
            { label: "About", href: "#about", id: "about", icon: UserRound },
            { label: "Skills", href: "#skills", id: "skills", icon: Layers },
            { label: "Experience", href: "#experience", id: "experience", icon: Briefcase },
            { label: "Projects", href: "#projects", id: "projects", icon: LayoutGrid },
            { label: "Certificates", href: "#certificates", id: "certificates", icon: Award },
            { label: "Education", href: "#education", id: "education", icon: GraduationCap },
            { label: "Resume", href: "#resume", id: "resume", icon: FileText, externalHint: true },
            // { label: "Contact", href: "#contact", id: "contact" },
        ],
        []
    );

    // Header.tsx - scroll detection
    useEffect(() => {
        const handleScroll = () => {
          const scrollY = window.scrollY ?? document.documentElement.scrollTop ?? document.body.scrollTop ?? 0;
          setIsScrolled(scrollY > 20);
        };
        handleScroll(); // initial
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const detectActiveSection = () => {
            if (window.scrollY < 40) {
                setActiveSection("hero");
                return;
            }

            const anchorY = window.innerHeight * 0.38;
            let currentId: string | null = null;

            for (const link of navLinks) {
                const el = document.getElementById(link.id);
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                if (rect.top <= anchorY) {
                    currentId = link.id;
                }
            }

            if (currentId) {
                setActiveSection(currentId);
            }
        };

        const syncFromHash = () => {
            const hash = window.location.hash.replace("#", "");
            if (hash && navLinks.some((link) => link.id === hash)) {
                setActiveSection(hash);
            } else {
                detectActiveSection();
            }
        };

        window.addEventListener("scroll", detectActiveSection, { passive: true });
        window.addEventListener("hashchange", syncFromHash);
        syncFromHash();

        return () => {
            window.removeEventListener("scroll", detectActiveSection);
            window.removeEventListener("hashchange", syncFromHash);
        };
    }, [navLinks, isMobileMenuOpen]);

    useEffect(() => {
        if (!isMobileMenuOpen) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isMobileMenuOpen]);

    return (
        <header className={`fixed left-0 right-0 transition-all duration-300 ${isMobileMenuOpen ? 'z-[60]' : 'z-50'} ${isScrolled ? 'top-2' : 'top-4'}`}>
            <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-300 bg-transparent ${isScrolled ? 'lg:bg-white/90 lg:backdrop-blur-md lg:shadow-lg lg:rounded-2xl lg:overflow-hidden' : ''}`}>
                <div className={`flex items-center justify-between transition-all duration-500 ease-in-out py-1.5`}>

                    {/* Logo */}
                    <Link
                        href="#hero"
                        onClick={() => {
                            setActiveSection("hero");
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="flex items-center gap-2.5 group"
                    >
                        <div className="relative flex items-center justify-center h-10 w-10 lg:h-8 lg:w-8 overflow-hidden rounded-full transition-transform duration-300 group-hover:scale-105 bg-white/55 backdrop-blur-xl border border-white/60 shadow-[0_8px_24px_rgba(15,23,42,0.08)] ring-1 ring-black/5 p-1 lg:bg-white lg:backdrop-blur-none lg:shadow-sm lg:border-slate-100 lg:ring-0 lg:p-0.5">
                            <Image
                                src="/assests/images/PK%20leaf%20logo%20%E2%80%94%20vector%20SVG.svg"
                                alt="Pritika Kumari Logo"
                                width={28}
                                height={28}
                                unoptimized
                                priority
                                className="object-contain"
                            />
                        </div>
                        <div className="hidden lg:block leading-tight">
                            <p className="text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-tight">Pritika Kumari</p>
                            <p className="text-[9px] font-bold uppercase tracking-widest text-emerald-600 leading-tight">HR Professional</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center px-1.5 py-0.5 transition-all duration-500 bg-transparent" aria-label="Primary navigation">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <Link
                                    key={link.id}
                                    href={link.href}
                                    onClick={() => {
                                        setActiveSection(link.id);
                                        play("nav");
                                        if (link.id === "hero") {
                                            window.scrollTo({ top: 0, behavior: "smooth" });
                                        }
                                    }}
                                    className={`
                                        group/nav relative px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-300 rounded-full
                                        ${isActive
                                            ? "text-emerald-400"
                                            : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/70"
                                        }
                                    `}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="desktop-active-pill"
                                            className="absolute inset-0 bg-black shadow-sm rounded-full"
                                            transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                            style={{ zIndex: 0 }}
                                        />
                                    )}
                                    <span className={`relative z-10 transition-colors duration-200 ${isActive ? "text-emerald-400" : "text-slate-700 group-hover/nav:text-slate-950"}`}>{link.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Desktop CTA, Sound Toggle & Mobile Toggle */}
                    <div className="flex items-center gap-1 lg:gap-2 rounded-full bg-white/55 backdrop-blur-xl border border-white/60 shadow-[0_8px_24px_rgba(15,23,42,0.08)] ring-1 ring-black/5 px-1.5 py-1 lg:bg-transparent lg:backdrop-blur-none lg:border-0 lg:shadow-none lg:ring-0 lg:p-0">
                        {/* Sound toggle — visible on all breakpoints */}
                        <SoundToggle />

                        <span className="h-4 w-px bg-slate-900/10 lg:hidden" aria-hidden="true" />

                        <Link
                            ref={desktopConnectRef}
                            href="#contact"
                            onMouseEnter={() => handleHoverEnter(desktopConnectRef)}
                            onMouseLeave={() => handleHoverLeave(desktopConnectRef)}
                            onClick={() => handleConnectClick(desktopConnectRef)}
                            className="hidden lg:inline-flex relative overflow-hidden items-center gap-1.5 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-bold tracking-wide text-white transition-colors hover:bg-slate-800 shadow-sm"
                        >
                            <div className="glass-shine absolute inset-0 -translate-x-[200%] skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full pointer-events-none" />
                            <UserRound className="connect-icon h-3.5 w-3.5 text-emerald-400 relative z-10" aria-hidden="true" />
                            <span className="text-emerald-400 relative z-10">Connect</span>
                        </Link>

                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${isMobileMenuOpen ? 'bg-slate-900/10 text-slate-900' : 'text-slate-800 hover:bg-white/60'}`}
                            aria-label="Toggle mobile menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 z-[60] bg-slate-900/25 backdrop-blur-sm transition-all duration-300 lg:hidden ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu Drawer */}
            <nav
                className={`fixed right-0 top-0 z-[70] h-dvh w-[82vw] max-w-[310px] rounded-l-3xl bg-gradient-to-b from-white via-[#F6FDF9] to-[#E3F9EE] shadow-2xl transition-transform duration-300 ease-out lg:hidden flex flex-col overflow-hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                aria-label="Mobile navigation"
            >
                <div className="flex shrink-0 items-center justify-between px-5 pt-5 pb-3.5 border-b border-emerald-900/5">
                    <div className="flex items-center gap-2.5">
                        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-sm border border-emerald-100">
                            <Image
                                src="/assests/images/PK%20leaf%20logo%20%E2%80%94%20vector%20SVG.svg"
                                alt="Pritika Kumari Logo"
                                width={28}
                                height={28}
                                unoptimized
                                className="object-contain"
                            />
                        </div>
                        <div className="leading-tight">
                            <p className="text-sm font-bold text-slate-900">Pritika Kumari</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600">HR Professional</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsMobileMenuOpen(false)}
                        aria-label="Close mobile menu"
                        className="rounded-full p-2 -mr-1 text-slate-500 hover:bg-emerald-100/50 transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="flex flex-col gap-1 px-4 py-4 overflow-y-auto overscroll-contain">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.id;
                        const Icon = link.icon;
                        return (
                            <Link
                                key={link.id}
                                href={link.href}
                                onClick={() => {
                                    setActiveSection(link.id);
                                    play("nav");
                                    setIsMobileMenuOpen(false);
                                    if (link.id === "hero") {
                                        window.scrollTo({ top: 0, behavior: "smooth" });
                                    }
                                }}
                                className={`
                                relative flex items-center gap-3.5 px-4 py-2.5 text-[15px] transition-colors duration-200 rounded-full
                                ${isActive
                                        ? "text-slate-950 font-bold"
                                        : "text-slate-800 font-semibold hover:bg-emerald-100/40"
                                    }
                            `}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="mobile-active-pill"
                                        className="absolute inset-0 bg-[#CCF5E4] rounded-full"
                                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                        style={{ zIndex: 0 }}
                                    />
                                )}
                                <Icon
                                    aria-hidden="true"
                                    className={`relative z-10 h-[18px] w-[18px] shrink-0 ${
                                        isActive ? "text-emerald-800" : "text-slate-700"
                                    }`}
                                />
                                <span className="relative z-10">{link.label}</span>
                                {link.externalHint && (
                                    <ExternalLink className="relative z-10 h-3.5 w-3.5 text-slate-600 ml-0.5" aria-hidden="true" />
                                )}
                            </Link>
                        );
                    })}
                </div>

                <div className="mt-auto pt-2">
                    <Link
                        ref={mobileConnectRef}
                        href="#contact"
                        onMouseEnter={() => handleHoverEnter(mobileConnectRef)}
                        onMouseLeave={() => handleHoverLeave(mobileConnectRef)}
                        onClick={() => {
                            handleConnectClick(mobileConnectRef);
                            setTimeout(() => setIsMobileMenuOpen(false), 200);
                        }}
                        className="group relative flex h-[136px] w-full items-end overflow-hidden rounded-t-2xl bg-[#0B1C28] px-5 pb-5 shadow-lg transition-transform active:scale-[0.99]"
                    >
                        {/* Subtle ambient radial glow & decorative curve */}
                        <div
                            className="pointer-events-none absolute inset-0"
                            style={{
                                background:
                                    "radial-gradient(circle at 80% 35%, rgba(16, 185, 129, 0.16) 0%, transparent 60%)",
                            }}
                        />
                        <svg
                            viewBox="0 0 280 136"
                            fill="none"
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                        >
                            <path
                                d="M-10 46 C 65 52, 125 24, 195 10 C 235 3, 265 8, 290 24"
                                stroke="#10B981"
                                strokeWidth="1"
                                strokeOpacity="0.45"
                            />
                        </svg>

                        {/* Left CTA Text */}
                        <div className="relative z-10 flex flex-col items-start">
                            <span className="text-[19px] font-bold leading-tight text-emerald-400">
                                Let&apos;s
                            </span>
                            <div className="flex items-center gap-2">
                                <span className="text-[19px] font-bold leading-tight text-emerald-400">
                                    Connect
                                </span>
                                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm transition-transform duration-300 group-hover:translate-x-0.5">
                                    <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
                                </span>
                            </div>
                        </div>

                        {/* Right Zoomed Hero Portrait (upper body only, clipping table, laptop & chair) */}
                        <Image
                            src="/assests/images/hero/heroImage.png"
                            alt="Pritika Kumari"
                            width={280}
                            height={280}
                            loading="lazy"
                            className="pointer-events-none select-none absolute -right-8 -top-3 w-[265px] h-auto max-w-none"
                        />
                    </Link>
                </div>
            </nav>
        </header>
    );
}
