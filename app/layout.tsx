import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { siteUrl } from "@/lib/site";
import ServiceWorkerRegistrar from "@/components/ServiceWorkerRegistrar";
import "./globals.css";

const title = "ResourceGuard — pierwszy krok, gdy jest ciężko";
const description =
  "Darmowe wsparcie w trudnym momencie: krótkie kroki na kryzys, prowadzone ćwiczenie oddechowe i całodobowe telefony zaufania. Bez konta, bez śledzenia, działa offline.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "ResourceGuard",
  keywords: [
    "telefon zaufania",
    "wsparcie w kryzysie",
    "atak paniki co robić",
    "ćwiczenie oddechowe na stres",
    "116 111",
    "pomoc psychologiczna dla młodzieży",
  ],
  manifest: "/manifest.webmanifest",
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "ResourceGuard",
    locale: "pl_PL",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  appleWebApp: {
    capable: true,
    title: "ResourceGuard",
    statusBarStyle: "black-translucent",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07111f",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "ResourceGuard",
  url: siteUrl,
  applicationCategory: "HealthApplication",
  operatingSystem: "Web",
  inLanguage: "pl-PL",
  isAccessibleForFree: true,
  description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "PLN" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body className="min-h-screen bg-night text-ink">
        <a
          href="#crisis-mode"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-night"
        >
          Przejdź do trybu kryzysowego
        </a>
        {children}
        <ServiceWorkerRegistrar />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
