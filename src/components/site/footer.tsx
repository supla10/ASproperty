import { ArrowUpRight, Instagram, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { site } from "@/lib/site";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "Services", href: "#services" },
  { label: "About us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const areas = [
  "Karanjade",
  "Kalundre",
  "Old Panvel",
  "New Panvel",
  "Kharghar",
  "Kamothe",
];

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-brand-dark">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/55">
              A family-run property consultancy helping families find verified
              homes in Karanjade and Panvel — with honest advice at every step.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dream Home on Instagram"
                className="grid size-9 place-items-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 px-3 py-1.5 text-xs font-medium text-cream/70 transition-colors hover:border-gold hover:text-gold"
              >
                WhatsApp
                <ArrowUpRight className="size-3" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/60 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Areas we serve
            </p>
            <ul className="mt-4 space-y-2.5">
              {areas.map((area) => (
                <li key={area} className="text-sm text-cream/60">
                  {area}, Navi Mumbai
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Reach us
            </p>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="flex items-start gap-2.5 text-cream/70 transition-colors hover:text-gold"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-gold/70" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-cream/60">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold/70" />
                {site.address}
              </li>
              <li className="flex items-start gap-2.5 text-cream/60">
                <Instagram className="mt-0.5 size-4 shrink-0 text-gold/70" />
                {site.handle}
              </li>
            </ul>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2.5 text-xs font-semibold text-brand-dark transition-colors hover:bg-gold-soft"
            >
              Book a free consultation
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Dream Home Property Consultants. All
            rights reserved.
          </p>
          <p>
            Karanjade · Panvel · Navi Mumbai · Prices are indicative and subject
            to change.
          </p>
        </div>
      </div>
    </footer>
  );
}
