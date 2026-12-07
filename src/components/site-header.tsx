"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, MapPin, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { navMenus } from "@/lib/data";

const topTabs = ["Buy", "Rent", "Sell", "Home Loans", "Home Interiors", "Advice"];

const cities = ["Bangalore", "Mumbai", "Hyderabad", "Pune", "New Delhi", "Chennai", "Gurgaon", "Noida", "Kolkata", "Ahmedabad"];

const nearby = ["Udupi", "Mangalore", "Belgaum", "Mysore"];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [city, setCity] = useState("Bangalore");
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50">
      {/* Red bar */}
      <div className="h-12 bg-brand">
        <div className="container-mb flex h-12 items-center">
          <button
            className="mr-1 grid size-8 place-items-center text-white lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>

          <div className="mr-6 shrink-0">
            <Logo light />
          </div>

          <div className="relative">
            <button
              onClick={() => setCityOpen((v) => !v)}
              className="flex items-center gap-1 px-2 text-[14px] font-semibold text-white"
            >
              {city}
              <ChevronDown className="size-3.5" />
            </button>
            {cityOpen && (
              <div className="absolute left-0 top-full z-50 mt-2 w-[520px] rounded-lg border border-[#d7d7d7] bg-white p-4 shadow-[0_3px_9px_rgba(48,48,48,.2)]">
                <div className="grid grid-cols-2 gap-x-6">
                  <div>
                    <p className="mb-1 flex items-center gap-1 text-[18px] text-ink"><MapPin className="size-4" /> Nearby Cities</p>
                    <div className="mt-2 grid grid-cols-2 gap-x-4">
                      {nearby.map((c) => (
                        <button key={c} onClick={() => { setCity(c); setCityOpen(false); }} className="py-0.5 text-left text-[12px] text-ink hover:text-brand">
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-1 text-[18px] text-ink">Popular Cities</p>
                    <div className="mt-2 grid grid-cols-2 gap-x-4">
                      {cities.map((c) => (
                        <button key={c} onClick={() => { setCity(c); setCityOpen(false); }} className={`py-0.5 text-left text-[12px] hover:text-brand ${city === c ? "font-semibold text-brand" : "text-ink"}`}>
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="ml-auto flex h-12 items-center">
            <Link href="/#prime" className="hidden h-full w-[120px] items-center justify-center text-[14px] font-semibold text-gold hover:underline lg:flex">
              AS Prime
            </Link>
            <div className="hidden h-full w-[100px] items-center justify-center lg:flex">
              <Link href="/#login" className="text-[14px] text-white hover:underline">Login</Link>
            </div>
            <div className="flex h-full w-[175px] items-center">
              <Link
                href="/post-property"
                className="flex w-[175px] items-center justify-between rounded-2xl bg-white px-4 py-2 text-[14px] font-medium text-ink shadow-sm transition hover:shadow-[0_3px_9px_rgba(48,48,48,.2)]"
              >
                <span className="whitespace-nowrap">Post Property</span>
                <span className="rounded-lg bg-gold px-2 py-0.5 text-[10px] font-semibold text-ink">FREE</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* White tab bar */}
      <div className="border-b border-[#e8e8e8] bg-white">
        <div className="container-mb flex h-10 items-center">
          <nav className="no-scrollbar flex h-10 items-stretch overflow-x-auto">
            {topTabs.map((tab) => {
              const menu = navMenus[tab];
              return (
                <div
                  key={tab}
                  className="relative flex items-stretch"
                  onMouseEnter={() => setOpenMenu(tab)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    className={`flex items-center gap-1 whitespace-nowrap border-b-2 px-3 text-[15px] transition ${
                      openMenu === tab ? "border-brand text-brand" : "border-transparent text-ink hover:text-brand"
                    }`}
                  >
                    {tab}
                    <ChevronDown className="size-3.5" />
                  </button>
                  {menu && openMenu === tab && (
                    <div className="absolute left-0 top-full z-50 w-[640px] rounded-b-lg border border-[#e8e8e8] bg-white p-5 shadow-[0_3px_9px_rgba(48,48,48,.2)]">
                      <div className="grid grid-cols-3 gap-5">
                        {menu.map((col) => (
                          <div key={col.heading}>
                            <p className="mb-2 text-[13px] font-semibold text-ink">{col.heading}</p>
                            <ul>
                              {col.items.map((it) => (
                                <li key={it}>
                                  <Link href={`/properties?q=${encodeURIComponent(it)}`} className="block py-0.5 text-[13px] text-ink-soft hover:text-brand">
                                    {it}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <Link href="/#help" className="flex items-center whitespace-nowrap px-3 text-[15px] text-ink hover:text-brand">
              Help
            </Link>
          </nav>
        </div>
      </div>

      {mobileOpen && (
        <div className="max-h-[70vh] overflow-y-auto border-b border-border bg-white px-4 py-3 lg:hidden">
          <div className="mb-2 flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm">
            <MapPin className="size-4 text-brand" />
            <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full bg-transparent font-medium outline-none">
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-0.5">
            {[...topTabs, "New Projects", "PG", "Plot", "Commercial"].map((t) => (
              <Link key={t} href={`/properties?type=${encodeURIComponent(t)}`} onClick={() => setMobileOpen(false)} className="rounded px-2 py-2 text-sm font-medium text-ink hover:bg-brand-light hover:text-brand">
                {t}
              </Link>
            ))}
          </div>
          <Link href="/post-property" onClick={() => setMobileOpen(false)} className="mt-2 block rounded-lg bg-brand py-2.5 text-center text-sm font-bold text-white">
            Post Property FREE
          </Link>
        </div>
      )}
    </header>
  );
}
