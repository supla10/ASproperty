import Link from "next/link";
import { Camera, MapPin } from "lucide-react";
import type { Property } from "@/lib/data";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-hairline bg-white transition hover:shadow-[0_4px_16px_rgba(48,48,48,0.12)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={property.image}
          alt={`${property.title} in ${property.locality}`}
          className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <span className="absolute left-2 top-2 flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5 text-[11px] font-semibold text-white">
          <Camera className="size-3" /> 18
        </span>
        {property.verified && (
          <span className="absolute right-2 top-2 rounded bg-teal px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
            Verified
          </span>
        )}
      </div>

      <div className="p-3">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[17px] font-bold text-ink">{property.price}</p>
          {property.owner && (
            <span className="rounded bg-brand-light px-1.5 py-0.5 text-[10px] font-bold uppercase text-brand">Owner</span>
          )}
        </div>
        <p className="mt-0.5 text-[13px] font-semibold text-ink">
          {property.title}
          <span className="ml-1 font-normal text-ink-soft">· {property.area}</span>
        </p>
        <p className="mt-1 flex items-center gap-1 text-[12px] text-ink-soft">
          <MapPin className="size-3 text-brand" />
          {property.locality}, {property.city}
        </p>
        <div className="mt-2 flex items-center justify-between border-t border-dashed border-hairline pt-2">
          <span className="text-[11px] text-ink-soft">{property.status}</span>
          <Link
            href={`/properties/${property.id}`}
            className="rounded border border-brand px-2.5 py-1 text-[11px] font-semibold text-brand transition hover:bg-brand hover:text-white"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
