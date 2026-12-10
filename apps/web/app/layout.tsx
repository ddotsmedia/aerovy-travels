import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { cn } from "@aerovy/ui";
import { playfair, inter, plexArabic } from "@/lib/fonts";
import { ThemeProvider } from "@/components/theme-provider";
import { TRPCProvider } from "@/lib/trpc/provider";
import { AnnouncementTicker } from "@/components/AnnouncementTicker";
import { JsonLd } from "@/components/JsonLd";
import { agencyLd, websiteLd } from "@/lib/seo";
import { activePromotions } from "@/lib/server/store";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { PublicOnly } from "@/components/public-only";
import { BottomBar } from "@/components/mobile/bottom-bar";
import { BackToTop } from "@/components/mobile/back-to-top";
import { Pwa } from "@/components/mobile/pwa";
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
  alternates: { canonical: "/", languages: { "en-AE": "/", "ar-AE": "/", "x-default": "/" } },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_AE",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Aerovy", statusBarStyle: "black-translucent" },
  other: { "apple-mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  themeColor: "#6B1E2E",
  viewportFit: "cover",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const ticker = (await activePromotions("ticker")).map(({ id, text_en, text_ar, link }) => ({
    id,
    text_en,
    text_ar,
    link,
  }));
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(playfair.variable, inter.variable, plexArabic.variable)}
    >
      <body className={cn("bg-bg text-text min-h-dvh font-sans antialiased")}>
        <TRPCProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            forcedTheme="light"
            disableTransitionOnChange
          >
            <PublicOnly>
              <AnnouncementTicker items={ticker} />
            </PublicOnly>
            <JsonLd data={agencyLd()} />
            <JsonLd data={websiteLd()} />
            <div className="flex min-h-dvh flex-col">
              <PublicOnly>
                <SiteHeader />
              </PublicOnly>
              <main className="flex-1">{children}</main>
              <PublicOnly>
                <div className="footer-pad bg-burgundy-dark pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
                  <SiteFooter />
                </div>
              </PublicOnly>
            </div>
            <PublicOnly>
              <WhatsAppFab />
            </PublicOnly>
            <BottomBar />
            <BackToTop />
            <PublicOnly>
              <Pwa />
            </PublicOnly>
            <PublicOnly>
              <CookieBanner />
            </PublicOnly>
            <CurrencyRatesLoader />
            <LangSync />
          </ThemeProvider>
        </TRPCProvider>
      </body>
    </html>
  );
}
