import type { Metadata, Viewport } from "next";
import "@fontsource/anton/400.css";
import "@fontsource/caveat-brush/400.css";
import "@fontsource-variable/dm-sans";
import "material-symbols/outlined.css";
import { CartProvider } from "@/components/cart/cart-provider";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { Toaster } from "@/components/cart/cart-toaster";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteChrome } from "@/components/layout/site-chrome";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://milca.co.zw"),
  title: {
    default: "MILCA — Wear Your Story | Zimbabwean Streetwear",
    template: "%s | MILCA",
  },
  description:
    "Heavyweight 240gsm boxy tees, 420gsm hoodies and custom prints, made with love in Zimbabwe and shipped nationwide from Bulawayo.",
  keywords: [
    "MILCA",
    "Zimbabwe streetwear",
    "Bulawayo clothing",
    "boxy tees Zimbabwe",
    "heavyweight hoodies",
    "custom prints Zimbabwe",
    "EcoCash clothing store",
  ],
  openGraph: {
    title: "MILCA — Wear Your Story",
    description:
      "Bold boxy tees, heavyweight hoodies and custom drops, made with love in Zimbabwe.",
    type: "website",
    locale: "en_ZW",
    siteName: "MILCA",
  },
  twitter: {
    card: "summary_large_image",
    title: "MILCA — Wear Your Story",
    description:
      "Bold boxy tees, heavyweight hoodies and custom drops, made with love in Zimbabwe.",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#FBF7EE",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-screen flex-col bg-cream font-body text-on-cream">
        <CartProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:border-2 focus:border-outline focus:bg-sunshine-yellow focus:px-5 focus:py-3 focus:font-label focus:text-label-lg"
          >
            Skip to content
          </a>
          <SiteChrome>
            <AnnouncementBar />
            <SiteHeader />
          </SiteChrome>
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteChrome>
            <SiteFooter />
            <CartDrawer />
            <Toaster />
          </SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}
