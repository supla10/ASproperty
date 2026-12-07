import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  Bath,
  BedDouble,
  Car,
  ChevronRight,
  Dumbbell,
  Fence,
  MapPin,
  Ruler,
  ShieldCheck,
  Sparkles,
  Trees,
  Zap,
} from "lucide-react";
import { ContactCard } from "@/components/contact-card";
import { PropertyCard } from "@/components/property-card";
import { properties } from "@/lib/data";

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

const amenities = [
  { icon: Car, label: "Covered Parking" },
  { icon: Dumbbell, label: "Gymnasium" },
  { icon: Trees, label: "Landscaped Garden" },
  { icon: Zap, label: "Power Backup" },
  { icon: ShieldCheck, label: "24x7 Security" },
  { icon: Fence, label: "Gated Community" },
  { icon: Sparkles, label: "Clubhouse" },
  { icon: Bath, label: "Swimming Pool" },
];

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);
  if (!property) notFound();

  const similar = properties.filter((p) => p.id !== id).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
      <nav className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-brand">Home</Link>
        <ChevronRight className="size-3" />
        <Link href="/properties" className="hover:text-brand">Properties</Link>
        <ChevronRight className="size-3" />
        <span className="text-ink">{property.title} in {property.locality}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={property.image} alt={property.title} className="aspect-[16/9] w-full object-cover" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[
              "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=70",
              "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=600&q=70",
              "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=70",
            ].map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="Property interior" className="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-extrabold text-ink">{property.title} for Sale</h1>
                  {property.verified && (
                    <span className="flex items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 text-[11px] font-bold text-brand">
                      <BadgeCheck className="size-3.5" /> Verified
                    </span>
                  )}
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-4 text-brand" /> {property.locality}, {property.city}
                </p>
              </div>
              <p className="text-2xl font-extrabold text-ink">{property.price}</p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: BedDouble, label: "Bedrooms", value: property.bhk },
                { icon: Bath, label: "Bathrooms", value: `${property.bathrooms}` },
                { icon: Ruler, label: "Super Area", value: property.area },
                { icon: Sparkles, label: "Furnishing", value: property.furnishing },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-secondary/60 p-3">
                  <s.icon className="size-4 text-brand" />
                  <p className="mt-1.5 text-sm font-bold text-ink">{s.value}</p>
                  <p className="text-[11px] text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h2 className="text-base font-bold text-ink">About this property</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                A beautifully designed {property.title.toLowerCase()} located in the heart of{" "}
                {property.locality}, {property.city}. This {property.furnishing.toLowerCase()} home
                offers spacious rooms, abundant natural light and premium fittings throughout.
                Enjoy seamless connectivity to schools, hospitals, malls and major IT hubs, making it
                an ideal choice for families and professionals alike. The property is {property.status.toLowerCase()}.
              </p>
            </div>

            <div className="mt-6">
              <h2 className="text-base font-bold text-ink">Amenities</h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {amenities.map((a) => (
                  <div key={a.label} className="flex items-center gap-2 rounded-lg border border-border p-2.5 text-xs text-ink">
                    <a.icon className="size-4 text-brand" /> {a.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Posted by</p>
                <p className="mt-1 text-sm font-bold text-ink">{property.postedBy}</p>
                <p className="text-xs text-muted-foreground">{property.postedDays} days ago · {property.city}</p>
              </div>
              <div className="rounded-xl border border-border p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Property status</p>
                <p className="mt-1 text-sm font-bold text-ink">{property.status}</p>
                <p className="text-xs text-muted-foreground">RERA ID: PRM/KA/RERA/1251/446/PR/000000</p>
              </div>
            </div>
          </div>
        </div>

        <aside>
          <div className="sticky top-40">
            <ContactCard price={property.price} />
          </div>
        </aside>
      </div>

      <section className="mt-12">
        <h2 className="mb-5 text-xl font-extrabold text-ink">Similar properties</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {similar.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
