"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Search } from "lucide-react";

const tabs = ["Buy", "Rent", "New Projects", "PG", "Plot", "Commercial"];

const residentialTypes = ["Flat", "House/Villa", "Plot", "1 BHK", "2 BHK", "3 BHK", "4 BHK", "5+ BHK"];
const commercialTypes = ["Office Space", "Shop/Showroom", "Commercial Land", "Warehouse/Godown", "Industrial Building", "Industrial Shed"];
const otherTypes = ["Agricultural Land", "Farm House"];

const areas = ["100", "200", "300", "400", "500", "1000", "1500", "2000", "3000", "4000", "5000", "10000", "25000", "50000"];

const budgetsMin = ["5 Lac", "10 Lac", "20 Lac", "30 Lac", "40 Lac", "50 Lac", "60 Lac", "70 Lac", "80 Lac", "90 Lac", "1 Cr", "1.2 Cr", "1.4 Cr", "1.6 Cr", "1.8 Cr", "2 Cr", "3 Cr", "5 Cr", "10 Cr"];
const budgetsMax = ["10 Lac", "20 Lac", "30 Lac", "40 Lac", "50 Lac", "60 Lac", "70 Lac", "80 Lac", "90 Lac", "1 Cr", "1.2 Cr", "1.4 Cr", "1.6 Cr", "1.8 Cr", "2 Cr", "3 Cr", "5 Cr", "10 Cr", "20 Cr"];

export function SearchHero() {
  const router = useRouter();
  const [tab, setTab] = useState("Buy");
  const [query, setQuery] = useState("");
  const [ptypes, setPtypes] = useState<string[]>([]);
  const [unit, setUnit] = useState("sqft");
  const [areaMin, setAreaMin] = useState("");
  const [areaMax, setAreaMax] = useState("");
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [panel, setPanel] = useState<null | "property" | "area" | "budget">(null);

  const toggleType = (t: string) =>
    setPtypes((v) => (v.includes(t) ? v.filter((x) => x !== t) : [...v, t]));

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    params.set("type", tab);
    if (ptypes.length) params.set("ptype", ptypes.join(","));
    if (areaMin) params.set("areaMin", areaMin);
    if (areaMax) params.set("areaMax", areaMax);
    if (budgetMin) params.set("budgetMin", budgetMin);
    if (budgetMax) params.set("budgetMax", budgetMax);
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#e9e5df]">
      <div className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=70"
          alt=""
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-white/70" />
      </div>

      <div className="container-mb pb-8 pt-7">
        <h1 className="text-center text-[24px] font-normal leading-tight text-ink sm:text-[28px]">
          Properties for the <span className="text-[34px] leading-none text-ink sm:text-[44px]" style={{ fontFamily: "var(--font-damion), cursive" }}>Global Indian!</span>
        </h1>

        {/* Tabs */}
        <div className="relative mx-auto mt-2 w-full max-w-[760px] text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setPtypes([]); }}
                className={`relative px-3 py-1.5 text-[14px] font-semibold transition ${
                  tab === t ? "text-brand" : "text-ink hover:text-brand"
                }`}
              >
                {t}
                {tab === t && <span className="absolute inset-x-1 -bottom-0.5 h-1 rounded-full bg-brand" />}
              </button>
            ))}
            <Link
              href="/post-property"
              className="px-3 py-1.5 text-[14px] font-semibold text-ink hover:text-brand"
            >
              Post Free Property Ad
            </Link>
          </div>
        </div>

        {/* Search pill */}
        <form onSubmit={submit} className="relative mx-auto mt-4 w-full max-w-[900px]">
          <div className="flex h-[62px] items-center rounded-[32px] border border-[#909090] bg-white shadow-[0_3px_12px_-9px_rgba(0,0,0,.4)]">
            <div className="relative h-9 flex-1 pl-8">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setPanel(null)}
                placeholder="Enter City, Locality, Project"
                className="h-9 w-full border-0 bg-transparent pr-4 text-[16px] text-ink-soft outline-none placeholder:text-[#909090]"
              />
            </div>

            <button
              type="button"
              onClick={() => setPanel(panel === "property" ? null : "property")}
              className="relative flex h-9 w-[170px] shrink-0 items-center justify-between border-l border-[#d7d7d7] px-4 text-[16px] text-ink-soft"
            >
              <span className="truncate">{ptypes.length ? ptypes.join(", ") : "Property Type"}</span>
              <ChevronDown className={`size-4 shrink-0 transition ${panel === "property" ? "rotate-180" : ""}`} />
            </button>

            <button
              type="button"
              onClick={() => setPanel(panel === "area" ? null : "area")}
              className={`relative mx-1 flex h-10 w-[120px] shrink-0 items-center justify-between rounded-[20px] border px-3 text-[15px] text-ink-soft ${panel === "area" ? "border-brand" : "border-[#d7d7d7]"}`}
            >
              <span className="truncate">{areaMin || areaMax ? `${areaMin || 0}-${areaMax || "∞"}` : "Area"}</span>
              <ChevronDown className={`size-4 shrink-0 transition ${panel === "area" ? "rotate-180" : ""}`} />
            </button>

            <button
              type="button"
              onClick={() => setPanel(panel === "budget" ? null : "budget")}
              className="flex h-9 w-[155px] shrink-0 items-center justify-between border-l border-[#d7d7d7] px-4 text-[16px] text-ink-soft"
            >
              <span className="truncate">{budgetMin || budgetMax ? `${budgetMin || 0} - ${budgetMax || "∞"}` : "Budget"}</span>
              <ChevronDown className={`size-4 shrink-0 transition ${panel === "budget" ? "rotate-180" : ""}`} />
            </button>

            <button
              type="submit"
              className="mr-1.5 flex h-12 w-[152px] shrink-0 items-center justify-center gap-1.5 rounded-[26px] bg-brand text-[18px] font-semibold text-white transition hover:bg-brand-dark"
            >
              <Search className="size-4" /> Search
            </button>
          </div>

          {/* Property type panel */}
          {panel === "property" && (
            <div className="absolute left-0 right-0 top-[68px] z-40 rounded-lg border border-[#d7d7d7] bg-white p-5 shadow-[0_3px_12px_rgba(48,48,48,.18)]">
              <p className="mb-3 text-[14px] font-semibold text-ink">Select Property Type</p>
              <div className="space-y-3">
                {[
                  { label: "Residential", items: residentialTypes },
                  { label: "Commercial", items: commercialTypes },
                  { label: "Other Property Types", items: otherTypes },
                ].map((g) => (
                  <div key={g.label}>
                    <p className="mb-1.5 text-[12px] font-semibold text-ink-soft">{g.label}</p>
                    <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                      {g.items.map((t) => (
                        <label key={t} className="flex cursor-pointer items-center gap-1.5 text-[13px] text-ink">
                          <input
                            type="checkbox"
                            checked={ptypes.includes(t)}
                            onChange={() => toggleType(t)}
                            className="size-3.5 accent-brand"
                          />
                          {t}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Area panel */}
          {panel === "area" && (
            <div className="absolute right-[330px] top-[68px] z-40 w-[300px] rounded-lg border border-[#d7d7d7] bg-white p-4 shadow-[0_3px_12px_rgba(48,48,48,.18)]">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[13px] font-semibold text-ink">Area</p>
                <div className="flex gap-1">
                  {["sqft", "sqyrd", "sqm"].map((u) => (
                    <button key={u} type="button" onClick={() => setUnit(u)} className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${unit === u ? "bg-brand text-white" : "bg-surface text-ink-soft"}`}>
                      {u}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select value={areaMin} onChange={(e) => setAreaMin(e.target.value)} className="h-9 rounded border border-[#d7d7d7] px-2 text-[13px] outline-none focus:border-brand">
                  <option value="">MIN</option>
                  {areas.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
                <select value={areaMax} onChange={(e) => setAreaMax(e.target.value)} className="h-9 rounded border border-[#d7d7d7] px-2 text-[13px] outline-none focus:border-brand">
                  <option value="">MAX</option>
                  {areas.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <p className="mt-2 text-[11px] text-ink-soft">Frequently searched: 1000, 1500, 2000 {unit}</p>
            </div>
          )}

          {/* Budget panel */}
          {panel === "budget" && (
            <div className="absolute right-[160px] top-[68px] z-40 w-[320px] rounded-lg border border-[#d7d7d7] bg-white p-4 shadow-[0_3px_12px_rgba(48,48,48,.18)]">
              <p className="mb-2 text-[13px] font-semibold text-ink">Budget</p>
              <div className="grid grid-cols-2 gap-2">
                <select value={budgetMin} onChange={(e) => setBudgetMin(e.target.value)} className="h-9 rounded border border-[#d7d7d7] px-2 text-[13px] outline-none focus:border-brand">
                  <option value="">Min</option>
                  {budgetsMin.map((b) => <option key={b} value={b}>₹{b}</option>)}
                </select>
                <select value={budgetMax} onChange={(e) => setBudgetMax(e.target.value)} className="h-9 rounded border border-[#d7d7d7] px-2 text-[13px] outline-none focus:border-brand">
                  <option value="">Max</option>
                  {budgetsMax.map((b) => <option key={b} value={b}>₹{b}</option>)}
                </select>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {["Under ₹50 Lac", "₹50 Lac - ₹1 Cr", "₹1 Cr - ₹1.5 Cr", "Above ₹1.5 Cr"].map((b) => (
                  <button key={b} type="button" onClick={() => router.push(`/properties?budget=${encodeURIComponent(b)}&type=${tab}`)} className="rounded-full bg-surface px-2 py-1 text-[10px] font-medium text-ink-soft hover:bg-brand-light hover:text-brand">
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
