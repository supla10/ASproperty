import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { Logo } from "@/components/logo";
import { footerCityLinks, footerOtherCities } from "@/lib/data";

const columns = [
  {
    title: "Buy",
    links: ["Flats in Bangalore", "House for Sale in Mumbai", "Villas in Hyderabad", "Plots in Pune", "Property in Delhi", "New Projects"],
  },
  {
    title: "Rent",
    links: ["Flats for Rent", "PG & Hostels", "Furnished Homes", "Office Space", "Shops for Rent", "Bachelor Friendly"],
  },
  {
    title: "Services",
    links: ["Home Loans", "Home Interiors", "Property Valuation", "Legal Services", "Find an Agent", "Rates & Trends"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Contact Us", "Advertise With Us", "Help Center", "Blog"],
  },
];

const social = [Facebook, Instagram, Twitter, Linkedin, Youtube];

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-hairline bg-surface">
      <div className="container-mb py-8">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-3 max-w-xs text-[12px] leading-relaxed text-ink-soft">
              India&apos;s trusted real estate marketplace. Discover verified homes,
              projects and expert advice — all in one place.
            </p>
            <div className="mt-4 flex gap-1.5">
              {social.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid size-8 place-items-center rounded-full bg-white text-ink-soft ring-1 ring-hairline transition hover:bg-brand hover:text-white"
                  aria-label="social"
                >
                  <Icon className="size-3.5" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-2.5 text-[12px] font-bold uppercase tracking-wide text-ink">{col.title}</h4>
              <ul className="space-y-1.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link href="/properties" className="text-[12px] text-ink-soft transition hover:text-brand">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-7 border-t border-hairline pt-5">
          <h4 className="mb-2 text-[12px] font-bold uppercase tracking-wide text-ink">Popular Cities</h4>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            {footerCityLinks.map((c) => (
              <Link key={c} href={`/properties?city=${encodeURIComponent(c)}`} className="text-[11px] text-ink-soft hover:text-brand">
                Property in {c}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-5 border-t border-hairline pt-5">
          <h4 className="mb-2 text-[12px] font-bold uppercase tracking-wide text-ink">Other Cities</h4>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            {footerOtherCities.map((c) => (
              <Link key={c} href={`/properties?city=${encodeURIComponent(c)}`} className="text-[11px] text-ink-soft hover:text-brand">
                Property in {c}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-5 border-t border-hairline pt-5">
          <h4 className="mb-2 text-[12px] font-bold uppercase tracking-wide text-ink">International</h4>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            {["NRI Home", "US", "UAE", "Canada", "Australia", "Singapore"].map((c) => (
              <Link key={c} href="/properties" className="text-[11px] text-ink-soft hover:text-brand">
                {c}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-ink">
        <div className="container-mb flex flex-col items-start justify-between gap-2 py-4 text-[11px] text-white/60 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} AS Properties Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="#" className="hover:text-white">Terms &amp; Conditions</Link>
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Cookie Policy</Link>
            <Link href="#" className="hover:text-white">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
