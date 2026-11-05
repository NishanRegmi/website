import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden pt-[72px]">
      <div className="pointer-events-none absolute inset-0 grid-paper opacity-40 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
      <div className="container-shell relative">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            Error 404 · Off the map
          </p>
          <h1 className="mt-6 font-serif text-[clamp(4rem,12vw,9rem)] leading-[0.82] tracking-[-0.06em]">
            Lost in
            <br />
            <span className="italic text-accent">thought.</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted">
            This page does not exist — perhaps it is still an idea, or perhaps
            the address has changed. Let&apos;s return to something solid.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-[11px] font-semibold text-paper transition-all hover:-translate-y-0.5 hover:bg-accent"
            >
              <ArrowLeft className="size-3.5" />
              Back home
            </Link>
            <Link
              href="/#research"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[11px] font-semibold transition-all hover:-translate-y-0.5 hover:border-accent/40"
            >
              Explore research
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
