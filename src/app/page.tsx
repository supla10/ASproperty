import { Hero } from "@/components/site/hero";
import { Properties } from "@/components/site/properties";
import { Services } from "@/components/site/services";
import { About } from "@/components/site/about";
import { Testimonials } from "@/components/site/testimonials";
import { Contact } from "@/components/site/contact";
import { FAQ } from "@/components/site/faq";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Properties />
      <Services />
      <About />
      <Testimonials />
      <Contact />
      <FAQ />
    </div>
  );
}
