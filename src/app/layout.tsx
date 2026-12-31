import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Providers from "@/components/Providers";
import { profile, siteUrl } from "@/data/profile";
import { seoDescription, seoKeywords, seoTitle } from "@/lib/seo";

const xHandle = profile.contact.x ? profile.contact.x.split("/").pop() : "";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: { default: seoTitle, template: `%s | ${profile.name}` },
  description: seoDescription,
  applicationName: `${profile.name} Portfolio`,
  keywords: seoKeywords,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  alternates: { canonical: "./" },
  openGraph: {
    type: "profile",
    url: "./",
    siteName: `${profile.name} Portfolio`,
    title: seoTitle,
    description: seoDescription,
    locale: "en_US",
    firstName: "Muhammad Abdullah",
    lastName: "Awan",
    username: "iMuhammadAbdullahAwan",
    images: [{ url: "og-image.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: ["og-image.png"],
    ...(xHandle ? { creator: `@${xHandle}` } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#05060f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${mono.variable} antialiased`}>
      <body className="noise min-h-screen overflow-x-clip font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
