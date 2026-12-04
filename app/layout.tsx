import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MotionProvider } from "@/components/site/Reveal";
import { navData } from "@/lib/catalog";
import { COMPANY } from "@/lib/company";

// Fonts are bundled in the repo (no download at build time).
const inter = localFont({
  src: "../src/assets/fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const jakarta = localFont({
  src: "../src/assets/fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});
const mono = localFont({
  src: [
    { path: "../src/assets/fonts/jetbrains-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../src/assets/fonts/jetbrains-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-jetbrains",
  display: "swap",
});

const description =
  "Parshva Group manufactures precision rubber gaskets for ductile iron, PVC and fire-protection pipelines, plus vibration-control components, to AWWA, ASTM, EN, IS and UL standards. Sanand, Ahmedabad, India.";

export const metadata: Metadata = {
  metadataBase: new URL("https://parshvagroup.com"),
  title: {
    default: "Parshva Group | Driven by Innovation, Defined by Quality",
    template: "%s | Parshva Group",
  },
  description,
  openGraph: {
    title: "Parshva Group | Precision rubber gaskets & seals",
    description,
    type: "website",
    siteName: "Parshva Group",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parshva Group | Precision rubber gaskets & seals",
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  legalName: COMPANY.legalName,
  url: "https://parshvagroup.com",
  email: COMPANY.emails[0].label,
  telephone: COMPANY.phones[0].label,
  sameAs: [COMPANY.social.instagram.url, COMPANY.social.x.url],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>
          <Header nav={navData()} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
