import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dream Home | Verified 1, 2 & 3 BHK Properties in Karanjade, Panvel",
  description:
    "Dream Home Property Consultants helps you buy, sell and rent verified homes in Karanjade and Panvel, Navi Mumbai. 1 BHK from ₹44 L, 2 BHK from ₹62 L. Call 93265 29527.",
  keywords: [
    "property in Karanjade",
    "flats in Panvel",
    "1 BHK Karanjade",
    "2 BHK Panvel",
    "Dream Home Panvel",
    "real estate Panvel",
  ],
  openGraph: {
    title: "Dream Home | Properties in Karanjade & Panvel",
    description:
      "Handpicked, verified 1, 2 and 3 BHK homes in Karanjade and Panvel. Honest advice from a family-run local consultancy.",
    type: "website",
    locale: "en_IN",
    siteName: "Dream Home",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dream Home | Properties in Karanjade & Panvel",
    description:
      "Verified homes in Karanjade and Panvel. Talk to Harsha — 93265 29527.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b3b2e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <TooltipProvider>
          <Toaster />
          {children}
        </TooltipProvider>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
