import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { cn } from "@aerovy/ui";
import { playfair, inter, plexArabic } from "@/lib/fonts";
import { ThemeProvider } from "@/components/theme-provider";
import { TRPCProvider } from "@/lib/trpc/provider";
import { AnnouncementTicker } from "@/components/AnnouncementTicker";
import { JsonLd } from "@/components/JsonLd";
import { agencyLd } from "@/lib/seo";
import { activePromotions } from "@/lib/server/store";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { CookieBanner } from "@/components/cookie-banner";
import { CurrencyRatesLoader } from "@/components/currency-rates-loader";
import { LangSync } from "@/components/lang-sync";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: "Luxury Holiday Packages from Abu Dhabi & Dubai | Aerovy Travels",
    template: "%s | Aerovy Travels",
  },
  alternates: { canonical: "/", languages: { "en-AE": "/", "ar-AE": "/" } },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_AE",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#6B1E2E",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const ticker = (await activePromotions("ticker")).map(({ id, text_en, text_ar, link }) => ({
    id,
    text_en,
    text_ar,
    link,
  }));
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          playfair.variable,
          inter.variable,
          plexArabic.variable,
          "bg-bg text-text min-h-dvh pb-14 font-sans antialiased lg:pb-0",
        )}
      >
        <TRPCProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            forcedTheme="light"
            disableTransitionOnChange
          >
            <AnnouncementTicker items={ticker} />
            <JsonLd data={agencyLd()} />
            <div className="flex min-h-dvh flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
            <WhatsAppFab />
            <CookieBanner />
            <CurrencyRatesLoader />
            <LangSync />
          </ThemeProvider>
        </TRPCProvider>
      </body>
    </html>
  );
}
