import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/site";

export function Testimonials() {
  return (
    <section className="bg-sand/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              In their words
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-brand sm:text-[2.6rem]">
              The best part of our job? The handovers.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink/60">
            Real families, real keys. A few words from people who started exactly
            where you are today.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <figure
              key={testimonial.name}
              className="relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[0_20px_60px_-45px_rgba(6,42,32,0.7)]"
            >
              <Quote className="absolute right-5 top-5 size-8 text-gold/25" />
              <div className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/75">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <span className="grid size-10 place-items-center rounded-full bg-brand font-display text-sm font-semibold text-gold">
                  {testimonial.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-ink/50">{testimonial.detail}</p>
                </div>
                <span className="ml-auto rounded-full bg-brand/5 px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-wide text-brand/60">
                  0{index + 1}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
