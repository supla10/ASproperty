"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, SlidersHorizontal, X } from "lucide-react";
import { PropertyCard } from "@/components/property-card";
import { budgetOptions, properties } from "@/lib/data";

const categories = ["Buy", "Rent", "New Projects", "PG", "Plot", "Commercial"];
const typeFilters = ["Flat", "Villa", "House", "Plot", "Shop", "Office"];
const furnishingFilters = ["Furnished", "Semi-furnished", "Unfurnished"];

function budgetToRange(label: string): [number, number] {
  switch (label) {
    case "Under ₹50 Lac": return [0, 5000000];
    case "₹50 Lac - ₹1 Cr": return [5000000, 10000000];
    case "₹1 Cr - ₹1.5 Cr": return [10000000, 15000000];
    case "₹1.5 Cr - ₹2 Cr": return [15000000, 20000000];
    case "₹2 Cr - ₹3 Cr": return [20000000, 30000000];
    case "Above ₹3 Cr": return [30000000, Infinity];
    default: return [0, Infinity];
  }
}

export function PropertiesClient({
  initialQuery,
  initialCategory,
  initialOwner,
  initialPropertyType,
  initialBudget,
}: {
  initialQuery: string;
  initialCategory: string;
  initialOwner: boolean;
  initialPropertyType: string;
  initialBudget: string;
}) {
  const [category, setCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : "Buy"
  );
  const [query, setQuery] = useState(initialQuery);
  const [types, setTypes] = useState<string[]>(
    typeFilters.includes(initialPropertyType) ? [initialPropertyType] : []
  );
  const [budget, setBudget] = useState(
    budgetOptions.includes(initialBudget) ? initialBudget : ""
  );
  const [furnishing, setFurnishing] = useState<string[]>([]);
  const [ownerOnly, setOwnerOnly] = useState(initialOwner);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState("relevance");
  const [mobileFilters, setMobileFilters] = useState(false);

  const toggle = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  const results = useMemo(() => {
    const [min, max] = budgetToRange(budget);
    let list = properties.filter((p) => {
      if (ownerOnly && !p.owner) return false;
      if (verifiedOnly && !p.verified) return false;
      if (types.length && !types.includes(p.type)) return false;
      if (furnishing.length && !furnishing.includes(p.furnishing)) return false;
      if (p.priceValue < min || p.priceValue > max) return false;
      if (query) {
        const q = query.toLowerCase();
        const hay = `${p.title} ${p.locality} ${p.city} ${p.type} ${p.bhk}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.priceValue - b.priceValue);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.priceValue - a.priceValue);
    if (sort === "newest") list = [...list].sort((a, b) => a.postedDays - b.postedDays);
    return list;
  }, [ownerOnly, verifiedOnly, types, furnishing, budget, query, sort]);

  const activeCount =
    types.length + furnishing.length + (budget ? 1 : 0) + (ownerOnly ? 1 : 0) + (verifiedOnly ? 1 : 0);

  const clearAll = () => {
    setTypes([]);
    setBudget("");
    setFurnishing([]);
    setOwnerOnly(false);
    setVerifiedOnly(false);
  };

  const FilterBlock = () => (
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-sm font-bold text-ink">Property Type</p>
        <div className="space-y-2">
          {typeFilters.map((t) => (
            <label key={t} className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground hover:text-ink">
              <input
                type="checkbox"
                checked={types.includes(t)}
                onChange={() => setTypes((v) => toggle(v, t))}
                className="size-4 rounded border-border accent-brand"
              />
              {t}
            </label>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-3 text-sm font-bold text-ink">Budget</p>
        <div className="space-y-2">
          {budgetOptions.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground hover:text-ink">
              <input
                type="radio"
                name="budget"
                checked={budget === b}
                onChange={() => setBudget(budget === b ? "" : b)}
                className="size-4 accent-brand"
              />
              {b}
            </label>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-3 text-sm font-bold text-ink">Furnishing</p>
        <div className="space-y-2">
          {furnishingFilters.map((f) => (
            <label key={f} className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground hover:text-ink">
              <input
                type="checkbox"
                checked={furnishing.includes(f)}
                onChange={() => setFurnishing((v) => toggle(v, f))}
                className="size-4 rounded border-border accent-brand"
              />
              {f}
            </label>
          ))}
        </div>
      </div>
      <div className="space-y-2.5 border-t border-border pt-4">
        <label className="flex cursor-pointer items-center justify-between text-sm font-medium text-ink">
          Owner properties only
          <input type="checkbox" checked={ownerOnly} onChange={(e) => setOwnerOnly(e.target.checked)} className="size-4 accent-brand" />
        </label>
        <label className="flex cursor-pointer items-center justify-between text-sm font-medium text-ink">
          Verified only
          <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} className="size-4 accent-brand" />
        </label>
      </div>
      {activeCount > 0 && (
        <button onClick={clearAll} className="w-full rounded-lg border border-border py-2 text-xs font-bold text-muted-foreground hover:border-brand hover:text-brand">
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
      <nav className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-brand">Home</Link>
        <ChevronRight className="size-3" />
        <span>Properties for {category}</span>
        <ChevronRight className="size-3" />
        <span className="text-ink">Bangalore</span>
      </nav>

      <div className="mb-5">
        <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">
          {results.length.toLocaleString("en-IN")} properties for {category.toLowerCase()} in Bangalore
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Verified listings with real photos, prices and owner details.
        </p>
      </div>

      <div className="no-scrollbar mb-4 flex gap-1 overflow-x-auto border-b border-border">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`whitespace-nowrap px-4 py-2.5 text-sm font-semibold transition ${
              category === c ? "border-b-2 border-brand text-brand" : "text-muted-foreground hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-border bg-white p-2.5">
        <div className="flex flex-1 items-center gap-2 rounded-lg bg-secondary/60 px-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search locality, project or builder"
            className="h-9 w-full bg-transparent text-sm outline-none"
          />
          {query && (
            <button onClick={() => setQuery("")} aria-label="Clear search">
              <X className="size-4 text-muted-foreground" />
            </button>
          )}
        </div>
        <button
          onClick={() => setMobileFilters(true)}
          className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-semibold text-ink lg:hidden"
        >
          <SlidersHorizontal className="size-4" /> Filters
          {activeCount > 0 && <span className="rounded-full bg-brand px-1.5 text-[10px] text-white">{activeCount}</span>}
        </button>
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-9 rounded-lg border border-border bg-white px-3 text-sm font-medium outline-none"
          >
            <option value="relevance">Sort: Relevance</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-40 rounded-2xl border border-border bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-base font-bold text-ink">Filters</p>
              <SlidersHorizontal className="size-4 text-muted-foreground" />
            </div>
            <FilterBlock />
          </div>
        </aside>

        <div>
          {results.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-white p-12 text-center">
              <p className="text-lg font-bold text-ink">No properties match your filters</p>
              <p className="mt-1 text-sm text-muted-foreground">Try adjusting the budget or clearing some filters.</p>
              <button onClick={clearAll} className="mt-4 rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {mobileFilters && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilters(false)} />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-white p-5">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-lg font-bold text-ink">Filters</p>
              <button onClick={() => setMobileFilters(false)} aria-label="Close">
                <X className="size-5" />
              </button>
            </div>
            <FilterBlock />
            <button onClick={() => setMobileFilters(false)} className="mt-6 w-full rounded-lg bg-brand py-3 text-sm font-bold text-white">
              Show {results.length} properties
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
