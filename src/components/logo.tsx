import Link from "next/link";

export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={`flex shrink-0 items-center gap-1.5 ${className}`} aria-label="AS Properties home">
      <svg viewBox="0 0 32 32" className="size-7 shrink-0" aria-hidden="true">
        <path d="M16 3 3 14h4v14h7v-9h4v9h7V14h4L16 3Z" fill={light ? "#ffffff" : "#d8232a"} />
        <path d="M16 3 3 14h4l9-7.6L25 14h4L16 3Z" fill={light ? "#ffc72c" : "#a5281b"} />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`whitespace-nowrap text-[20px] font-extrabold tracking-tight ${light ? "text-white" : "text-brand"}`}>
          as<span className="font-semibold">properties</span>
        </span>
      </span>
    </Link>
  );
}
