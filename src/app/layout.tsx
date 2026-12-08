import type { Metadata, Viewport } from "next";
import { OG_IMAGE } from "@/site/seo";
import { Geist } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { BottomNav, SearchHost } from "@/components/app-shell";
import { ShareHost } from "@/components/share";
import { HideOnEmbed } from "@/components/embed-client";
import { CurrencyProvider } from "@/lib/currency";
import { SITE } from "@/site/config";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  // Installed to the home screen, it opens like an app (see manifest.ts).
  appleWebApp: { capable: true, title: SITE.name, statusBarStyle: "default" },
  // Default share image; pages without their own image use this.
  openGraph: { type: "website", siteName: SITE.name, locale: "en_US", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", site: SITE.xHandle, images: [OG_IMAGE.url] },
  // Site ownership tags. Keep them: removing one un-claims the site.
  // Pinterest: claims swiftfigure.com for pinterest.com/swiftfigure (2026-12-08).
  verification: { other: { "p:domain_verify": "7aaca51ad01be2c61a79e00051502766" } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Lets the layout use the full screen on notched phones (safe areas in CSS).
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <CurrencyProvider>
          <HideOnEmbed>
            <SiteHeader />
          </HideOnEmbed>
          {children}
          <HideOnEmbed>
            <SiteFooter year={new Date().getFullYear()} />
            <BottomNav />
            <SearchHost />
            <ShareHost />
          </HideOnEmbed>
        </CurrencyProvider>
        {SITE.webAnalyticsToken && (
          // Cloudflare Web Analytics: cookieless page views, loaded after the page.
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: SITE.webAnalyticsToken })}
          />
        )}
      </body>
    </html>
  );
}
