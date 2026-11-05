import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/#home"
      aria-label="Nishan Regmi — home"
      className={cn("group flex items-center gap-3", className)}
    >
      <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface/80 shadow-sm transition-colors duration-300 group-hover:border-accent/60">
        <span className="absolute inset-1 rounded-full border border-dashed border-accent/30 transition-transform duration-700 group-hover:rotate-45" />
        <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-accent" />
        <span className="font-serif text-[15px] font-medium italic leading-none">NR</span>
      </span>
      <span className="flex flex-col">
        <span className="text-[15px] font-semibold leading-tight tracking-[-0.02em]">
          Nishan Regmi
        </span>
        <span className="mt-0.5 hidden font-mono text-[8px] uppercase tracking-[0.17em] text-muted min-[350px]:block">
          Data Science · AI Research
        </span>
      </span>
    </Link>
  );
}
