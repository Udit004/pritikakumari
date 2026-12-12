"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useMemo, useRef } from "react";
import { UserRound, Menu, X } from "lucide-react";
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
            { label: "Home", href: "#hero", id: "hero" },
            { label: "About", href: "#about", id: "about" },
            { label: "Skills", href: "#skills", id: "skills" },
            { label: "Experience", href: "#experience", id: "experience" },
            { label: "Projects", href: "#projects", id: "projects" },
            { label: "Certificates", href: "#certificates", id: "certificates" },
            { label: "Education", href: "#education", id: "education" },
            { label: "Resume", href: "#resume", id: "resume" },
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
        const observedIds = new Set<string>();

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (visibleSections.length > 0) {
                    setActiveSection(visibleSections[0].target.id);
                }
            },
            {
                root: null,
                threshold: [0.15, 0.35, 0.6],
                rootMargin: "-18% 0px -45% 0px",
            }
        );

        const observeSections = () => {
            navLinks.forEach((link) => {
                const element = document.getElementById(link.id);
                if (element && !observedIds.has(link.id)) {
                    observer.observe(element);
                    observedIds.add(link.id);
                }
            });
        };

        observeSections();

        const mutationObserver = new MutationObserver(() => {
            observeSections();
        });

        mutationObserver.observe(document.body, {
            childList: true,
            subtree: true,
        });

        const syncFromHash = () => {
            const hash = window.location.hash.replace("#", "");
            if (hash && navLinks.some((link) => link.id === hash)) {
                setActiveSection(hash);
            }
        };

        window.addEventListener("hashchange", syncFromHash);
        syncFromHash();

        return () => {
            window.removeEventListener("hashchange", syncFromHash);
            mutationObserver.disconnect();
            observer.disconnect();
        };
    }, [navLinks]);

    return (
        <header className={`fixed left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'top-2' : 'top-4'}`}>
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
                                        relative px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-300 rounded-full
                                        ${isActive
                                            ? "text-emerald-400"
                                            : "text-slate-500 hover:text-slate-900 hover:bg-slate-100/50"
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
                                    <span className={`relative z-10 ${isActive ? "text-emerald-400" : "text-black"}`}>{link.label}</span>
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
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`lg:hidden inline-flex items-center justify-center rounded-full p-1.5 transition-colors ${isMobileMenuOpen ? 'bg-slate-900/10 text-slate-900' : 'text-slate-800 hover:bg-white/60'}`}
                            aria-label="Toggle mobile menu"
                        >
                            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm transition-all duration-300 lg:hidden ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu Drawer */}
            <nav
                className={`fixed right-0 top-0 z-50 h-dvh w-[85vw] max-w-[320px] bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                aria-label="Mobile navigation"
            >
                <div className="flex shrink-0 items-center justify-between px-6 py-5 border-b border-slate-100">
                    <p className="text-sm font-bold tracking-wide text-slate-900 uppercase">Menu</p>
                    <button onClick={() => setIsMobileMenuOpen(false)} className="rounded-full p-2 -mr-2 text-slate-500 hover:bg-slate-100 transition-colors">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="flex flex-col gap-1.5 p-6 overflow-y-auto">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.id;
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
                                relative px-4 py-3.5 text-sm font-semibold transition-colors duration-200 rounded-xl
                                ${isActive
                                        ? "text-emerald-800 border-transparent"
                                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-transparent"
                                    }
                            `}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="mobile-active-pill"
                                        className="absolute inset-0 bg-emerald-50 border border-emerald-100/50 rounded-xl"
                                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                        style={{ zIndex: 0 }}
                                    />
                                )}
                                <span className="relative z-10">{link.label}</span>
                            </Link>
                        );
                    })}
                </div>

                <div className="mt-auto p-6 border-t border-slate-100 bg-slate-50">
                    <Link
                        ref={mobileConnectRef}
                        href="#contact"
                        onMouseEnter={() => handleHoverEnter(mobileConnectRef)}
                        onMouseLeave={() => handleHoverLeave(mobileConnectRef)}
                        onClick={() => {
                            handleConnectClick(mobileConnectRef);
                            setTimeout(() => setIsMobileMenuOpen(false), 200); // Slight delay to see the bounce
                        }}
                        className="inline-flex relative overflow-hidden w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-slate-800 shadow-sm"
                    >
                        <div className="glass-shine absolute inset-0 -translate-x-[150%] skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full pointer-events-none" />
                        <UserRound className="connect-icon h-4 w-4 text-emerald-400 relative z-10" />
                        <span className="text-emerald-400 relative z-10">Let&apos;s Connect</span>
                    </Link>
                </div>
            </nav>
        </header>
    );
}
