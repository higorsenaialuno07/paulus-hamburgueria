import { cn } from "@/lib/utils";

export function LogoMark({ className }) {
  return (
    <span
      className={cn(
        "relative grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-brand-red shadow-[0_6px_18px_-6px_rgba(211,26,32,0.8)]",
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="h-7 w-7">
        <path d="M7.5 17.4c0-5.6 5.7-9.1 12.5-9.1s12.5 3.5 12.5 9.1H7.5Z" fill="#fff" />
        <rect x="7" y="19.6" width="26" height="3.1" rx="1.55" fill="#fff" />
        <rect x="8.4" y="24.4" width="23.2" height="3.1" rx="1.55" fill="#fff" />
        <path d="M7.5 29.2h25c0 3.9-2.9 5.8-6.4 5.8H13.9c-3.5 0-6.4-1.9-6.4-5.8Z" fill="#fff" />
        <circle cx="15.5" cy="13.8" r="1.05" fill="#D31A20" />
        <circle cx="21" cy="12.3" r="1.05" fill="#D31A20" />
        <circle cx="26" cy="14.4" r="1.05" fill="#D31A20" />
      </svg>
    </span>
  );
}

export default function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <LogoMark className={compact ? "h-10 w-10 rounded-xl" : ""} />
      <div className="leading-none">
        <p className="font-heading text-xl font-extrabold tracking-tight text-brand-red sm:text-2xl">
          Paulu&apos;s
        </p>
        <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.32em] text-brand-graphite/55">
          hamburgueria
        </p>
      </div>
    </div>
  );
}