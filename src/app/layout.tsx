import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TransitFlow — Sydney public transport, live",
    template: "%s · TransitFlow",
  },
  description:
    "Live Sydney train, metro, bus, and light rail departures, disruption alerts, and journey planning in one clean app.",
  keywords: [
    "Sydney public transport",
    "Sydney train times",
    "NSW transit app",
    "live departures Sydney",
    "Sydney trip planner",
  ],
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon-512.png",
    apple: "/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    title: "TransitFlow",
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: siteUrl,
    siteName: "TransitFlow",
    title: "TransitFlow — Sydney public transport, live",
    description:
      "Live Sydney train, metro, bus, and light rail departures, disruption alerts, and journey planning in one clean app.",
    images: [{ url: "/icon-512.png", width: 512, height: 512 }],
  },
  twitter: {
    card: "summary",
    title: "TransitFlow — Sydney public transport, live",
    description: "Live Sydney transit departures and disruption alerts in one clean app.",
    images: ["/icon-512.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "TransitFlow",
    applicationCategory: "TravelApplication",
    operatingSystem: "Any (Web, installable PWA)",
    description:
      "Live Sydney train, metro, bus, and light rail departures, disruption alerts, and journey planning.",
    areaServed: {
      "@type": "City",
      name: "Sydney",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "AUD",
    },
  };

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
