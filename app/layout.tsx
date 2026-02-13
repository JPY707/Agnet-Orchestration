import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const rawBaseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.VERCEL_URL ||
  "http://localhost:3000";

const baseUrl = rawBaseUrl.startsWith("http")
  ? rawBaseUrl
  : `https://${rawBaseUrl}`;



export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Go Light Run Deep",
    template: "%s | Go Light Run Deep",
  },
  description: "Go Light, Run Deep - Minimalist and focused.",
  openGraph: {
    title: "Go Light Run Deep",
    description: "Go Light, Run Deep - Minimalist and focused.",
    url: baseUrl,
    siteName: "Go Light Run Deep",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Go Light Run Deep",
    description: "Go Light, Run Deep - Minimalist and focused.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
