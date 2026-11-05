import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { BlogExplorer } from "@/components/blog/blog-explorer";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Essays and working notes by Nishan Regmi on artificial intelligence, machine learning, computer vision, AI agents, physics, and the research journey.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Journal — Nishan Regmi",
    description:
      "Essays and working notes on AI, machine learning, computer vision, physics, and the research journey.",
    url: `${site.url}/blog`,
  },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Journal / Essays & notes"
        title={
          <>
            Thinking in{" "}
            <span className="italic text-accent">public.</span>
          </>
        }
        description="Working notes on intelligent systems, scientific methods, and the questions I keep returning to. Some essays are polished; others are a record of understanding in progress."
        meta={
          <div className="flex flex-wrap items-center gap-4 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            <span>05 essays</span>
            <span className="size-0.5 rounded-full bg-line" />
            <span>AI · Research · Physics</span>
            <span className="size-0.5 rounded-full bg-line" />
            <span>Updated 2026</span>
          </div>
        }
      />

      <section className="section-pad">
        <div className="container-shell">
          <BlogExplorer />

          <div className="mt-16 flex flex-col gap-5 rounded-2xl border border-line bg-surface/50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                A conversation, not a broadcast
              </p>
              <p className="mt-2 max-w-xl font-serif text-2xl leading-tight tracking-[-0.03em]">
                If an essay raises a question, I would be glad to hear it.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-5 py-3 text-[11px] font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
            >
              Start a conversation
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
