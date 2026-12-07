"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Phone, MessageSquare, CalendarClock } from "lucide-react";

export function ContactCard({ price }: { price: string }) {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || phone.length < 10) {
      toast.error("Please enter your name and a valid 10-digit phone number.");
      return;
    }
    setSent(true);
    toast.success("Enquiry sent! The owner will contact you shortly.");
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Property price</p>
      <p className="mt-1 text-2xl font-extrabold text-ink">{price}</p>
      <p className="mt-1 text-xs text-muted-foreground">EMI from ₹58,420/month*</p>

      {sent ? (
        <div className="mt-5 rounded-xl bg-brand/10 p-4 text-center">
          <p className="text-sm font-bold text-brand">Enquiry sent successfully</p>
          <p className="mt-1 text-xs text-muted-foreground">
            The owner will get in touch with you soon.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-4 space-y-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="h-11 w-full rounded-xl border border-border bg-secondary/40 px-3 text-sm outline-none focus:border-brand focus:bg-white"
          />
          <div className="flex gap-2">
            <span className="flex h-11 items-center rounded-xl border border-border bg-secondary/40 px-3 text-sm font-medium text-muted-foreground">+91</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
              placeholder="Phone number"
              inputMode="numeric"
              className="h-11 w-full rounded-xl border border-border bg-secondary/40 px-3 text-sm outline-none focus:border-brand focus:bg-white"
            />
          </div>
          <button type="submit" className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white transition hover:bg-brand-dark">
            <MessageSquare className="size-4" /> Contact Owner
          </button>
        </form>
      )}

      <button className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-border text-sm font-bold text-ink transition hover:border-brand hover:text-brand">
        <Phone className="size-4" /> View Phone Number
      </button>
      <button className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-secondary text-sm font-bold text-ink transition hover:bg-brand/10 hover:text-brand">
        <CalendarClock className="size-4" /> Schedule a Visit
      </button>
      <p className="mt-3 text-center text-[10px] leading-relaxed text-muted-foreground">
        By continuing, you agree to our Terms &amp; Privacy Policy and consent to be contacted.
      </p>
    </div>
  );
}
