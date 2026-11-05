import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  BookOpen,
  Download,
  Microscope,
} from "lucide-react";
import { site } from "@/data/site";
import { buttonBase, buttonVariants, cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "AI Agents",
  "Scientific Machine Learning",
  "Data-Driven Research",
];

export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-shell">
        <SectionHeading
          eyebrow="01 / About"
          title={
            <>
              A physicist&apos;s lens on{" "}
              <span className="italic text-accent">intelligent systems.</span>
            </>
          }
          description="My work sits between the rigour of the physical sciences and the empirical craft of machine learning. I am interested in systems that help us see, reason, and discover."
        />

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="relative">
            <div className="relative mx-auto max-w-[27rem] lg:sticky lg:top-28">
              <div className="absolute -left-3 -top-3 h-full w-full rounded-[2rem] border border-accent/20 bg-accent-soft/40" />
              <figure className="relative overflow-hidden rounded-[2rem] border border-line bg-surface shadow-card">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src="/gallery/observatory.jpg"
                    alt="A star-filled night sky over a mountain range — a visual connection between physics and scientific curiosity"
                    fill
                    sizes="(max-width: 1024px) 90vw, 30vw"
                    className="object-cover transition-transform duration-[1.4s] hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/10 to-transparent" />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-paper/60">
                      Field note · 001
                    </span>
                    <span className="rounded-full border border-paper/20 bg-forest/20 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-paper/70 backdrop-blur-sm">
                      Nepal
                    </span>
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="max-w-[18rem] font-serif text-2xl leading-[1.12] tracking-[-0.025em] text-paper">
                      From observing the universe to modelling how we understand it.
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-paper/15 pt-4">
                      <div>
                        <p className="text-sm font-semibold text-paper">
                          Nishan Regmi
                        </p>
                        <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-paper/50">
                          Data Science · AI Research
                        </p>
                      </div>
                      <span className="grid size-10 place-items-center rounded-full border border-paper/20 bg-paper/5 font-serif text-sm italic text-paper backdrop-blur">
                        NR
                      </span>
                    </div>
                  </figcaption>
                </div>
              </figure>

              <div className="mt-4 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-surface/60 px-2 py-4">
                <div className="px-3 text-center">
                  <p className="font-serif text-xl leading-none">B.Sc.</p>
                  <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
                    Physics
                  </p>
                </div>
                <div className="px-3 text-center">
                  <p className="font-serif text-xl leading-none">M.Sc.</p>
                  <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
                    Data Science
                  </p>
                </div>
                <div className="px-3 text-center">
                  <p className="font-serif text-xl leading-none">AI</p>
                  <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
                    Researcher
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-full border border-line bg-surface">
                  <Microscope className="size-3.5 text-accent" strokeWidth={1.7} />
                </span>
                <h3 className="font-serif text-3xl tracking-[-0.03em]">Who I am</h3>
              </div>
              <div className="mt-6 space-y-5 text-[15px] leading-[1.85] text-muted">
                <p>
                  I am a Data Science graduate with an academic background in
                  Physics. My academic journey has developed my interest in
                  combining scientific thinking with Artificial Intelligence
                  and computational methods.
                </p>
                <p>
                  My goal is to pursue research and contribute to the
                  development of intelligent systems that can address meaningful
                  scientific and real-world challenges. I care about questions
                  that are difficult to answer well, and about methods that make
                  the path to an answer more transparent.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="mt-9">
              <p className="eyebrow mb-3.5">Research interests</p>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-[11px] font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-accent-soft/50"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <div className="grid gap-5 border-y border-line py-6 sm:grid-cols-2">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <Atom className="size-3.5 text-copper" strokeWidth={1.7} />
                    <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-muted">
                      Academic background
                    </p>
                  </div>
                  <p className="text-sm leading-6">
                    B.Sc. Physics{" "}
                    <span className="text-muted">→</span> M.Sc. Data Science
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    Patan Multiple Campus · Tribhuvan University
                  </p>
                </div>
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <BookOpen className="size-3.5 text-accent" strokeWidth={1.7} />
                    <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-muted">
                      Current objective
                    </p>
                  </div>
                  <p className="text-sm leading-6">
                    Doctoral research in AI
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    Vision, scientific ML, and agentic systems
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="mt-7">
              <div className="relative overflow-hidden rounded-2xl border border-accent/20 bg-accent-soft/55 p-5 sm:p-6">
                <div className="absolute -right-6 -top-10 font-serif text-[9rem] italic leading-none text-accent/[0.07]">
                  “
                </div>
                <p className="relative max-w-xl font-serif text-xl leading-[1.35] tracking-[-0.02em] text-foreground sm:text-2xl">
                  The most interesting research questions live where a
                  discipline&apos;s assumptions stop being obvious.
                </p>
                <p className="relative mt-4 font-mono text-[9px] uppercase tracking-[0.13em] text-accent-deep dark:text-accent">
                  A working principle
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={site.cvPath}
                download
                className={cn(buttonBase, buttonVariants.primary)}
              >
                <Download className="size-4" strokeWidth={1.8} />
                Download my CV
              </a>
              <Link
                href={`mailto:${site.email}`}
                className={cn(buttonBase, buttonVariants.secondary)}
              >
                Start a conversation
                <ArrowUpRight className="size-4 transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
              </Link>
              <Link
                href="/#research"
                className="ml-1 inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-foreground"
              >
                Read my research
                <ArrowRight className="size-3.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
