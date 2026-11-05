import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  backHref?: string;
  backLabel?: string;
  meta?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  backHref,
  backLabel = "Back",
  meta,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-line/80 pt-[72px]",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 grid-paper opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      <div className="pointer-events-none absolute -right-32 -top-24 size-[26rem] rounded-full bg-accent/5 blur-[80px]" />
      <div className="container-shell relative py-14 sm:py-20 lg:py-24">
        {backHref && (
          <Link
            href={backHref}
            className="mb-8 inline-flex items-center gap-2 text-[11px] font-semibold text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            {backLabel}
          </Link>
        )}
        <div className="flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-copper" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h1 className="mt-6 max-w-5xl font-serif text-[clamp(2.8rem,7vw,5.8rem)] font-normal leading-[0.96] tracking-[-0.05em]">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted sm:text-[15px]">
            {description}
          </p>
        )}
        {meta && <div className="mt-7">{meta}</div>}
        {children}
      </div>
    </section>
  );
}
