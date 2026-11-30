import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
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
  // Default share image; pages without their own image use this.
  openGraph: { images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE.name }] },
  twitter: { images: ["/og-image.png"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <CurrencyProvider>
          <SiteHeader />
          {children}
          <SiteFooter year={new Date().getFullYear()} />
        </CurrencyProvider>
      </body>
    </html>
  );
}
