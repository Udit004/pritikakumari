import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Toaster } from "@/components/toaster";
import "./globals.css";
import Script from "next/script";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ClarityProvider from "@/components/ClarityProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SoundProvider } from "@/components/SoundProvider";

// Primary body font — clean, humanist, highly readable
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Display / heading font — confident serif, built for consultancies & premium B2B brands
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pritikakumari.vercel.app"),

  title: {
    default:
      "Pritika Kumari | HR Operations Specialist | HR Generalist | HR Analyst",
    template: "%s | Pritika Kumari",
  },

  description:
    "Pritika Kumari is an MBA-qualified HR Operations Specialist with expertise in HRMS administration, employee lifecycle management, payroll coordination, compliance management, recruitment support, HR analytics, and people operations.",

  keywords: [
    "Pritika",
    "Pritika Kumari",
    "Pritika Tiwari",
    "HR Executive",
    "HR Operations Specialist",
    "HR Generalist",
    "HR Analyst",
    "People Operations",
    "HRMS Administration",
    "Payroll Coordination",
    "Employee Lifecycle Management",
    "Human Resources",
    "Talent Management",
    "Recruitment",
    "Employee Engagement",
    "HR Compliance",
    "MBA HR",
    "HR Professional India",
  ],

  authors: [
    {
      name: "Pritika Kumari",
    },
  ],

  creator: "Pritika Kumari",

  publisher: "Pritika Kumari",

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title:
      "Pritika Kumari (Pritika Tiwari) | HR Operations Specialist | HR Generalist",

    description:
      "Pritika Kumari, also known as Pritika Tiwari, is an MBA-qualified HR professional specializing in employee lifecycle management, HRMS administration, payroll coordination, HR analytics, and compliance.",

    url: "https://pritikakumari.vercel.app",

    siteName: "Pritika Kumari Portfolio",

    locale: "en_US",

    type: "profile",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pritika Kumari HR Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Pritika Kumari (Pritika Tiwari) | HR Operations Specialist",
    description:
      "Pritika Kumari, also known as Pritika Tiwari, is an HR Operations Specialist with expertise in HRMS, payroll, compliance, and employee lifecycle management.",
    images: ["/og-image.png"],
  },

  alternates: {
    canonical: "https://pritikakumari.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} min-h-screen overflow-x-clip antialiased`}
    >
      <body className="min-h-screen flex flex-col overflow-x-clip bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-emerald-400 focus:shadow-lg"
        >
          Skip to main content
        </a>
        <div id="scroll-sentinel" aria-hidden className="h-px w-full" />
        <GoogleAnalytics />
        <ClarityProvider />
        <Toaster />
        <SmoothScrollProvider>
          <SoundProvider>{children}</SoundProvider>
        </SmoothScrollProvider>

        <Script
          id="person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",

              name: "Pritika Kumari",

              alternateName: ["Pritika", "Pritika Tiwari"],

              url: "https://pritikakumari.vercel.app",

              jobTitle: "HR Operations Specialist",

              description:
                "MBA-qualified HR Operations Specialist specializing in employee lifecycle management, HRMS administration, payroll coordination and HR analytics.",

              image:
                "https://pritikakumari.vercel.app/profile.jpg",

              knowsAbout: [
                "Human Resources",
                "HR Operations",
                "HR Analytics",
                "HRMS",
                "Payroll Management",
                "Employee Lifecycle Management",
                "Compliance",
              ],

              sameAs: [
                "https://www.linkedin.com/in/pritika-kumari-a68192376/",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
