import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      <a
        href={`tel:${site.phoneRaw}`}
        aria-label={`Call Dream Home on ${site.phoneDisplay}`}
        className="grid size-11 place-items-center rounded-full border border-brand/15 bg-cream text-brand shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-white sm:size-12"
      >
        <Phone className="size-5" />
      </a>
      <a
        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
          "Hi Dream Home, I'd like to know more about properties in Karanjade / Panvel."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Dream Home on WhatsApp"
        className="group flex items-center gap-2 rounded-full bg-[#1f9d63] p-3 text-cream shadow-[0_12px_30px_-10px_rgba(31,157,99,0.8)] transition-transform hover:-translate-y-0.5 sm:py-3 sm:pl-3.5 sm:pr-4"
      >
        <MessageCircle className="size-5" />
        <span className="hidden text-xs font-semibold sm:inline">WhatsApp us</span>
      </a>
    </div>
  );
}
