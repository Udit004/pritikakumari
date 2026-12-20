# Frontend Performance Audit & Optimization Report

## Environment & Tooling
- **Framework**: Next.js `16.2.4` (App Router, Turbopack), React `19.2.4`
- **Measurement Target**: Production build (`npm run build` + `npm run start`), never `next dev`.
- **Tooling Used**:
  - **Headless Chrome via Chrome DevTools Protocol (CDP)**: `PerformanceObserver` (`paint`, `largest-contentful-paint`, `layout-shift`, `longtask`), `Network` domain, `Emulation.setCPUThrottlingRate(4)`, and `Network.emulateNetworkConditions` (Slow 4G: 1.6 Mbps down / 750 Kbps up / 150 ms RTT).
  - **Node `zlib` Bundle & Asset Analyzer**: Measured `.next/static/chunks` (Raw, Gzip, Brotli) and `public/` assets.
  - **Tooling Limitations**: `lighthouse` CLI and `@playwright/test` were not installed locally in the workspace, and `pagespeed.web.dev` requires a live public deployment URL; reproducible local Chrome CDP + Node `zlib` measurements were used instead.

---

## Before vs. After Comparison (Production Build)

### Route: `/` — Desktop (`1366×768`, unthrottled)
| Metric | Before | After | Change |
|---|---:|---:|---:|
| **FCP** | 656 ms | 460 ms | -29.9% |
| **LCP** | 2,432 ms | 932 ms | -61.7% |
| **TBT** | 728 ms | 0 ms | -100.0% |
| **Long Tasks** | 11 | 0 | -100.0% |
| **CLS** | 0 | 0 | 0 |
| **TTFB** | 129 ms | 128 ms | -0.8% |
| **DOM Nodes** | 4,238 | 437 | -89.7% |
| **Requests** | 55 | 26 | -52.7% |
| **Total Transferred** | 2,612.1 KB | 511.6 KB | -80.4% |
| **Image Transferred** | 1,351.2 KB | 41.4 KB | -96.9% |
| **Script Transferred** | 611.1 KB | 272.4 KB | -55.4% |
| **WASM / Lottie on Load** | 419.6 KB | 0 KB | -100.0% |

### Route: `/` — Mobile (`390×844`, Slow 4G + 4× CPU)
| Metric | Before | After | Change |
|---|---:|---:|---:|
| **FCP** | 2,188 ms | 1,860 ms | -15.0% |
| **LCP** | 15,464 ms | 1,892 ms | **-87.8%** |
| **TBT** | 1,532 ms | 287 ms | -81.3% |
| **Long Tasks** | 20 | 6 | -70.0% |
| **CLS** | 0 | 0 | 0 |
| **TTFB** | 150 ms | 150 ms | 0.0% |
| **DOM Nodes** | 4,246 | 437 | -89.7% |
| **Requests** | 56 | 27 | -51.8% |
| **Total Transferred** | 2,787.7 KB | 551.6 KB | -80.2% |
| **Image Transferred** | 1,526.5 KB | 81.4 KB | -94.7% |

### Route: `/HR_news`
| Profile | Metric | Before | After | Change |
|---|---|---:|---:|---:|
| **Desktop** | LCP | 252 ms | 208 ms | -17.5% |
| **Desktop** | Total Transferred | 622.5 KB | 413.3 KB | -33.6% |
| **Mobile (4G + 4× CPU)** | TBT | 608 ms | 178 ms | -70.7% |
| **Mobile (4G + 4× CPU)** | CLS | 0.0014 | 0 | -100.0% |
| **Mobile (4G + 4× CPU)** | Total Transferred | 622.5 KB | 413.3 KB | -33.6% |
| **Accessibility** | `<main>` landmark | Missing | Present | Fixed |

---

## Root Causes Found & Optimizations Applied

1. **1.45 MB Base64-Wrapped SVG as Hero LCP (`src/features/hero/hero-section.tsx`, `src/features/home/components/header.tsx`)**:
   - `public/assests/images/hero/heroImage.svg` wrapped a 1536×1024 embedded raster PNG inside an `<svg>` and was rendered with `unoptimized`, bypassing Next.js AVIF/WebP optimization and resizing.
   - Extracted the raster to `public/assests/images/hero/heroImage.png`, removed `unoptimized`, and set `priority` + `fetchPriority="high"` exclusively on the Hero LCP `<Image>`. Mobile LCP dropped from **15,464 ms to 1,892 ms**.
2. **False `priority` on Below-the-Fold Images**:
   - Removed `priority` and added `loading="lazy"` across `skills-section.tsx`, `SingleSkillCardBack.tsx`, `experience-section.tsx`, `ProjectHeader.tsx`, `certifications/components/Header.tsx`, `CertificateList.tsx`, `MobileCertificatesDeck.tsx`, `SingleCertificate.tsx`, `education-section.tsx`, and `resume-section.tsx`.
3. **Eager DotLottie WASM & AI Chat Bundle (`src/features/aiChat/ai-chat-launcher.tsx`, `src/features/aiChat/ai-chat-section.tsx`, `src/app/globals.css`)**:
   - Replaced eager `AiChatSection` mount (which fetched `dotlottie-player.wasm` 377.3 KB from `cdn.jsdelivr.net`, `marcos-launcher-idle.lottie` 42.3 KB, `react-markdown`, `rehype-highlight`, and `highlight.js` CSS on initial load) with a lightweight `< 2 KB` `AiChatLauncher` button that preloads on `pointerenter`/`focus` and mounts on `click`.
   - Moved `@import "highlight.js/styles/github.css";` out of `src/app/globals.css` into `ai-chat-section.tsx`.
4. **Monolithic Client Hydration of All 9 Sections (`src/components/LazySection.tsx`, `src/features/home/home-page.tsx`)**:
   - Wrapped all 8 below-the-fold sections in `LazySection` (`IntersectionObserver` with `450px` rootMargin + hash/anchor-click reveal support) paired with `next/dynamic`, cutting initial DOM nodes from **4,238 to 437** and Desktop TBT from **728 ms to 0 ms**.
5. **Eager Third-Party Analytics (`src/components/GoogleAnalytics.tsx`, `src/components/ClarityProvider.tsx`)**:
   - Deferred Google Analytics (`gtag.js`, 181.2 KB) and Microsoft Clarity (`clarity.js`, 25.2 KB) until first user interaction (`pointerdown`, `keydown`, `scroll`, `touchstart`) or a 9,000 ms post-TTI fallback.
6. **Accessibility (`src/app/HR_news/page.tsx`)**:
   - Wrapped `/HR_news` content in `<main>` and added `aria-hidden="true"` to decorative spinner SVG.

## Remaining Trade-Offs
- **Hero GSAP Text Entrance**: `HeroSection` still uses GSAP for title rotation and `.hero-left-elem` entrance animation; keeping `hero-section.tsx` as a client component preserves the exact interactive UI and animations, contributing to the remaining 6 short/medium tasks (287 ms TBT) under 4× CPU throttling on Mobile.
- **Full-Repo ESLint**: Pre-existing lint issues exist in untouched files (`scripts/generate-ai-md.js`, `src/app/api/HR_news_Automation/route.tsx`, `src/components/SoundProvider.tsx`, `src/features/projects/ProjectFooter.tsx`, `src/hooks/useSectionTracking.ts`, `src/lib/analytics.ts`). All modified and newly created files pass `eslint` and `tsc --noEmit` with zero errors.
