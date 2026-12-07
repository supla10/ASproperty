"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, ChevronDown, Home, MapPin, Search } from "lucide-react";
import { budgetOptions } from "@/lib/data";

const categories = ["Buy", "Rent", "New Projects", "PG", "Commercial"];
const propertyTypes = ["Flat", "House", "Villa", "Plot", "Shop", "Office"];
const popularLocations = ["Bangalore", "Mumbai", "Hyderabad", "Pune", "New Delhi", "Chennai"];

export function SearchHero() {
  const router = useRouter();
  const [category, setCategory] = useState("Buy");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [budget, setBudget] = useState("");

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams({ type: category });
    if (location.trim()) params.set("q", location.trim());
    if (propertyType) params.set("ptype", propertyType);
    if (budget) params.set("budget", budget);
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <section className="bg-[#f4f6f2]">
      <div className="container-mb py-10 sm:py-14">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            AS Properties · Find your next home
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            A better place to begin your search
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-ink-soft sm:text-base">
            Explore homes and properties across India, with the details you need to choose confidently.
          </p>
        </div>

        <div className="mx-auto mt-7 max-w-[980px]">
          <div className="flex items-center gap-1 overflow-x-auto rounded-t-2xl border border-b-0 border-hairline bg-white px-3 pt-2">
            {categories.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={category === option}
                onClick={() => setCategory(option)}
                className={`relative shrink-0 px-4 py-3 text-sm font-semibold transition ${
                  category === option ? "text-brand" : "text-ink-soft hover:text-ink"
                }`}
              >
                {option}
                {category === option && (
                  <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-brand" />
                )}
              </button>
            ))}
            <Link
              href="/post-property"
              className="ml-auto hidden shrink-0 px-3 py-3 text-xs font-semibold text-ink-soft transition hover:text-brand sm:block"
            >
              List your property
            </Link>
          </div>

          <form
            onSubmit={search}
            className="grid gap-2 rounded-b-2xl border border-hairline bg-white p-3 shadow-[0_16px_40px_-30px_rgba(32,48,43,.4)] sm:grid-cols-[minmax(190px,1.5fr)_minmax(140px,1fr)_minmax(150px,1fr)_auto] sm:items-center"
          >
            <label className="flex h-12 items-center gap-2.5 rounded-xl border border-hairline px-3.5 focus-within:border-brand">
              <MapPin className="size-4 shrink-0 text-brand" />
              <span className="sr-only">City, locality or project</span>
              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="City, locality or project"
                className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-soft"
              />
            </label>

            <label className="relative flex h-12 items-center gap-2 rounded-xl border border-hairline px-3.5 focus-within:border-brand">
              <Building2 className="size-4 shrink-0 text-brand" />
              <span className="sr-only">Property type</span>
              <select
                value={propertyType}
                onChange={(event) => setPropertyType(event.target.value)}
                className="w-full appearance-none bg-transparent pr-5 text-sm text-ink outline-none"
              >
                <option value="">All property types</option>
                {propertyTypes.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 size-4 text-ink-soft" />
            </label>

            <label className="relative flex h-12 items-center gap-2 rounded-xl border border-hairline px-3.5 focus-within:border-brand">
              <Home className="size-4 shrink-0 text-brand" />
              <span className="sr-only">Budget</span>
              <select
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
                className="w-full appearance-none bg-transparent pr-5 text-sm text-ink outline-none"
              >
                <option value="">Any budget</option>
                {budgetOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 size-4 text-ink-soft" />
            </label>

            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              <Search className="size-4" />
              Search
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs">
            <span className="font-semibold text-ink">Popular cities</span>
            {popularLocations.map((place) => (
              <Link
                key={place}
                href={`/properties?q=${encodeURIComponent(place)}&type=${encodeURIComponent(category)}`}
                className="text-ink-soft transition hover:text-brand"
              >
                {place}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
