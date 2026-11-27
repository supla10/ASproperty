import { MessageCircle, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs, site } from "@/lib/site";

export function Faq() {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Good to know
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-brand sm:text-[2.6rem]">
            Questions buyers ask us every week
          </h2>
          <p className="mt-4 text-ink/65">
            Still unsure about something? Ask us directly — we answer on call and
            WhatsApp every day between 9 AM and 8 PM.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href={`tel:${site.phoneRaw}`}
              className="inline-flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-brand transition-colors hover:border-gold"
            >
              <span className="grid size-9 place-items-center rounded-full bg-brand/10 text-brand">
                <Phone className="size-4" />
              </span>
              <span>
                Call us
                <span className="block text-xs font-normal text-ink/50">
                  {site.phoneDisplay}
                </span>
              </span>
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-brand transition-colors hover:border-gold"
            >
              <span className="grid size-9 place-items-center rounded-full bg-brand/10 text-brand">
                <MessageCircle className="size-4" />
              </span>
              <span>
                WhatsApp
                <span className="block text-xs font-normal text-ink/50">
                  Usually replies in minutes
                </span>
              </span>
            </a>
          </div>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue="faq-0"
          className="rounded-2xl border border-border bg-card px-5 sm:px-6"
        >
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.q} value={`faq-${index}`}>
              <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-brand hover:no-underline sm:text-lg">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-ink/65">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
