import Link from "next/link";

export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  const color = light ? "#ffffff" : "#176b5b";
  return (
    <Link href="/" className={`flex shrink-0 items-center gap-1.5 ${className}`} aria-label="AS Properties home">
      <svg viewBox="0 0 36 36" className="size-8 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="32" height="32" rx="11" fill={light ? "rgba(255,255,255,.16)" : "#e8f2ed"} />
        <path d="M10 17.5 18 11l8 6.5V27H10V17.5Z" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
        <path d="M16 27v-6h4v6" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`whitespace-nowrap text-[18px] font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>
          AS<span className={`ml-1 font-medium ${light ? "text-white/75" : "text-ink-soft"}`}>Properties</span>
        </span>
      </span>
    </Link>
  );
}
