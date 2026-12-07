"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Plus, Sparkles, ShieldCheck, TrendingUp } from "lucide-react";

const steps = ["Property Details", "Location & Price", "Contact Details"];

export default function PostPropertyPage() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [role, setRole] = useState("Owner");
  const [form, setForm] = useState({
    type: "Flat",
    bhk: "3 BHK",
    city: "Bangalore",
    locality: "",
    area: "",
    price: "",
    name: "",
    phone: "",
  });

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const next = () => {
    if (step < steps.length - 1) setStep((s) => s + 1);
    else setDone(true);
  };

  if (done) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand/10">
          <CheckCircle2 className="size-9 text-brand" />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold text-ink">Your property has been listed!</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Our team will verify your listing within 24 hours. You&apos;ll start receiving genuine
          leads from buyers and tenants soon.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/properties" className="rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white">
            Browse Properties
          </Link>
          <button onClick={() => { setDone(false); setStep(0); }} className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-ink">
            Post another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <nav className="mb-3 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-brand">Home</Link>
            <ChevronRight className="size-3" />
            <span className="text-ink">Post Property</span>
          </nav>
          <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">Post your property for free</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Reach lakhs of genuine buyers and tenants. Zero listing charges.
          </p>

          <div className="mt-6 flex items-center gap-2">
            {steps.map((s, i) => (
              <div key={s} className="flex flex-1 items-center gap-2">
                <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${i <= step ? "bg-brand text-white" : "bg-secondary text-muted-foreground"}`}>
                  {i + 1}
                </span>
                <span className={`hidden text-xs font-semibold sm:block ${i <= step ? "text-ink" : "text-muted-foreground"}`}>{s}</span>
                {i < steps.length - 1 && <span className={`h-0.5 flex-1 rounded ${i < step ? "bg-brand" : "bg-border"}`} />}
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-white p-6">
            <div className="mb-4 inline-flex rounded-lg bg-secondary p-1">
              {["Owner", "Agent", "Builder"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`rounded-md px-4 py-1.5 text-xs font-bold transition ${role === r ? "bg-white text-ink shadow-sm" : "text-muted-foreground"}`}
                >
                  {r}
                </button>
              ))}
            </div>

            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-ink">Property type</label>
                  <div className="flex flex-wrap gap-2">
                    {["Flat", "House", "Villa", "Plot", "Shop", "Office"].map((t) => (
                      <button
                        key={t}
                        onClick={() => set("type", t)}
                        className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${form.type === t ? "border-brand bg-brand/10 text-brand" : "border-border text-muted-foreground hover:border-brand/50"}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-ink">Bedrooms</label>
                  <div className="flex flex-wrap gap-2">
                    {["1 BHK", "2 BHK", "3 BHK", "4 BHK", "5+ BHK"].map((b) => (
                      <button
                        key={b}
                        onClick={() => set("bhk", b)}
                        className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${form.bhk === b ? "border-brand bg-brand/10 text-brand" : "border-border text-muted-foreground hover:border-brand/50"}`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink">Built-up area (sqft)</label>
                  <input
                    value={form.area}
                    onChange={(e) => set("area", e.target.value)}
                    placeholder="e.g. 1650"
                    inputMode="numeric"
                    className="h-11 w-full rounded-xl border border-border bg-secondary/40 px-3 text-sm outline-none focus:border-brand focus:bg-white"
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-ink">City</label>
                    <select value={form.city} onChange={(e) => set("city", e.target.value)} className="h-11 w-full rounded-xl border border-border bg-secondary/40 px-3 text-sm outline-none focus:border-brand">
                      {["Bangalore", "Mumbai", "Hyderabad", "Pune", "New Delhi", "Chennai", "Gurgaon", "Noida"].map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-ink">Locality</label>
                    <input value={form.locality} onChange={(e) => set("locality", e.target.value)} placeholder="e.g. Whitefield" className="h-11 w-full rounded-xl border border-border bg-secondary/40 px-3 text-sm outline-none focus:border-brand focus:bg-white" />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink">Expected price</label>
                  <input value={form.price} onChange={(e) => set("price", e.target.value)} placeholder="e.g. ₹1.25 Cr" className="h-11 w-full rounded-xl border border-border bg-secondary/40 px-3 text-sm outline-none focus:border-brand focus:bg-white" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink">Your name</label>
                  <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Full name" className="h-11 w-full rounded-xl border border-border bg-secondary/40 px-3 text-sm outline-none focus:border-brand focus:bg-white" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink">Phone number</label>
                  <div className="flex gap-2">
                    <span className="flex h-11 items-center rounded-xl border border-border bg-secondary/40 px-3 text-sm text-muted-foreground">+91</span>
                    <input value={form.phone} onChange={(e) => set("phone", e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit mobile" inputMode="numeric" className="h-11 w-full rounded-xl border border-border bg-secondary/40 px-3 text-sm outline-none focus:border-brand focus:bg-white" />
                  </div>
                </div>
                <label className="flex items-start gap-2 text-xs text-muted-foreground">
                  <input type="checkbox" className="mt-0.5 size-4 accent-brand" defaultChecked />
                  I agree to AS Properties&apos; Terms &amp; Conditions and consent to be contacted.
                </label>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-ink disabled:opacity-40"
              >
                Back
              </button>
              <button onClick={next} className="flex items-center gap-1.5 rounded-xl bg-brand px-6 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark">
                {step === steps.length - 1 ? "Post Property" : "Continue"} <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl bg-brand-deep p-5 text-white">
            <Sparkles className="size-6 text-brand" />
            <h3 className="mt-3 text-lg font-bold">Why post with us?</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-white/80">
              {[
                "Free listing, zero charges",
                "Verified buyer & tenant leads",
                "Direct calls, no middlemen",
                "Boost visibility with AS Prime",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-brand" /> {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-ink"><ShieldCheck className="size-4 text-brand" /> Trusted by lakhs</div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl bg-secondary/60 p-3">
                <p className="text-lg font-extrabold text-ink">15L+</p>
                <p className="text-[11px] text-muted-foreground">Listings</p>
              </div>
              <div className="rounded-xl bg-secondary/60 p-3">
                <p className="text-lg font-extrabold text-ink">1.2L+</p>
                <p className="text-[11px] text-muted-foreground">Owners</p>
              </div>
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground"><TrendingUp className="size-3.5 text-brand" /> Avg. 12 leads per listing</p>
          </div>
          <Link href="/properties" className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white py-3 text-sm font-semibold text-ink hover:border-brand">
            <Plus className="size-4" /> Explore listings
          </Link>
        </aside>
      </div>
    </div>
  );
}
