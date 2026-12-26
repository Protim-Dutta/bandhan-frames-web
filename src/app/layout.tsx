import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { siteConfig } from "@/data/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyOrderCta } from "@/components/layout/StickyOrderCta";
import { MetaPixelScript } from "@/components/integrations/MetaPixelScript";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.brandName} | Gift Your Love a Story`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Gift your love a story — a glossy keepsake magazine of your anniversary, your love, and your memories. Customised editions starting at ₹299.",
  openGraph: {
    title: `${siteConfig.brandName} | Gift Your Love a Story`,
    description:
      "A glossy keepsake magazine of your anniversary, your love, your memories. Choose your pages and continue on WhatsApp.",
    images: [{ url: siteConfig.ogImage, alt: `${siteConfig.brandName} keepsake magazine` }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} | Gift Your Love a Story`,
    description:
      "A glossy keepsake magazine of your anniversary, your love, your memories.",
    images: [siteConfig.ogImage],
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
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-offwhite text-dark-brown">
        <MetaPixelScript />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyOrderCta />
      </body>
    </html>
  );
}
