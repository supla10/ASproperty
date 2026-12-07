import type { Metadata } from "next";
import { Montserrat, Damion, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const damion = Damion({
  variable: "--font-damion",
  subsets: ["latin"],
  weight: "400",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Real Estate | Property in India | Buy/Sale/Rent Properties | AS Properties",
  description:
    "AS Properties is India's trusted real estate marketplace. Explore 15 lakh+ verified properties for sale and rent, new projects, home loans and interiors.",
  keywords: [
    "real estate",
    "property for sale",
    "property for rent",
    "flats",
    "villas",
    "plots",
    "AS Properties",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${damion.variable} ${geistMono.variable} antialiased`}
      >
        <TooltipProvider>
          <Toaster />
          <SiteHeader />
          <div className="min-h-screen">{children}</div>
          <SiteFooter />
        </TooltipProvider>
        <script dangerouslySetInnerHTML={{__html:"setTimeout(()=>{var m=document.querySelector('main');var out=[...m.children].map((c,i)=>i+':'+Math.round(c.getBoundingClientRect().height));document.title=out.join(' ')},1500)"}} />{/* PROBE */}
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
