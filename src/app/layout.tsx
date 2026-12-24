import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { Sidebar } from "@/components/Sidebar";
import { MobileNav } from "@/components/MobileNav";
import { RouteAtmosphere } from "@/components/RouteAtmosphere";
import { PixelWipeTransition } from "@/components/PixelWipeTransition";
import { CommandPalette } from "@/components/CommandPalette";
import { Footer } from "@/components/sections/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mirrdev.tech"),
  title: {
    default: "Amirul Nur Cahyo (MirrDev) | Software Engineer & Informatics Student",
    template: "%s | MirrDev",
  },
  description:
    "Personal portfolio of Amirul Nur Cahyo (MirrDev), an Informatics Engineering student building software, tools, and games.",
  keywords: [
    "Amirul Nur Cahyo",
    "MirrDev",
    "Software Engineer",
    "Full-Stack Developer",
    "Informatics Engineering",
    "Universitas Sriwijaya",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
  ],
  authors: [{ name: "Amirul Nur Cahyo", url: "https://github.com/Hatzlingr" }],
  creator: "MirrDev",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mirrdev.tech",
    title: "Amirul Nur Cahyo (MirrDev) | Software Engineer & Informatics Student",
    description:
      "Personal portfolio of Amirul Nur Cahyo (MirrDev): software projects, technical skills, experience, and achievements.",
    siteName: "MirrDev",
  },
  icons: {
    icon: [
      { url: "/icon-emerald.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
  },
};

// Reads the persisted theme before first paint. Without this, a returning
// yellow-theme visitor sees an emerald flash until React hydrates.
// See: node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("emerald_portfolio_theme");if(t==="yellow"){document.documentElement.setAttribute("data-theme","yellow")}}catch(e){}})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--text-primary)]">
        <ThemeProvider>
          <div className="relative min-h-screen bg-[var(--background)] text-[var(--text-primary)] transition-colors duration-[var(--theme-transition-duration)]">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:border focus:border-[var(--border)] focus:bg-[var(--surface)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              Skip to content
            </a>

            {/* Persistent Desktop Sidebar */}
            <Sidebar />

            {/* Persistent Mobile Top Navigation */}
            <MobileNav />

            {/* Command Palette (Ctrl+K / Cmd+K) */}
            <CommandPalette />

            {/* Content Area + Footer */}
            <div className="relative md:pl-[var(--sidebar-width)] min-h-screen flex flex-col transition-colors duration-[var(--theme-transition-duration)]">
              <RouteAtmosphere />
              <PixelWipeTransition />
              <div className="relative z-10 w-full max-w-5xl mx-auto flex-1 flex flex-col px-6 sm:px-12 lg:px-20">
                <main id="main-content" className="flex-1 flex flex-col">
                  {children}
                </main>
                <Footer />
              </div>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
