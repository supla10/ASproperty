import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/site/hero";
import { Properties } from "@/components/site/properties";
import { Services } from "@/components/site/services";
import { About } from "@/components/site/about";
import { AreasMarquee } from "@/components/site/areas-marquee";
import { Testimonials } from "@/components/site/testimonials";
import { Faq } from "@/components/site/faq";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { FloatingActions } from "@/components/site/floating-actions";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Dream Home Property Consultants",
  description:
    "Property consultancy in Karanjade and Panvel, Navi Mumbai, helping families buy, sell and rent verified homes.",
  telephone: site.phoneRaw,
  areaServed: ["Karanjade", "Panvel", "Navi Mumbai"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Panvel",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 09:00-20:00",
  sameAs: [site.instagram],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main>
        <Hero />
        <Properties />
        <Services />
        <About />
        <AreasMarquee />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
