import { Home } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  compact = false,
  light = false,
}: {
  className?: string;
  compact?: boolean;
  light?: boolean;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative grid size-10 shrink-0 place-items-center rounded-full",
          light ? "bg-cream/10 ring-1 ring-cream/30" : "bg-brand"
        )}
      >
        <Home
          className={cn("size-5", light ? "text-gold-soft" : "text-gold")}
          strokeWidth={2.2}
        />
        <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-gold ring-2 ring-cream" />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-[1.35rem] font-semibold tracking-tight",
              light ? "text-cream" : "text-brand"
            )}
          >
            Dream Home
          </span>
          <span
            className={cn(
              "mt-1 text-[0.58rem] font-medium uppercase tracking-[0.28em]",
              light ? "text-cream/60" : "text-ink/55"
            )}
          >
            Property Consultants
          </span>
        </span>
      )}
    </span>
  );
}
