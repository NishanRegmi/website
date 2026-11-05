"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  MapPin,
  Telescope,
} from "lucide-react";
import { journey, site } from "@/data/site";
import { buttonBase, buttonVariants, cn } from "@/lib/utils";
import { SocialLinks } from "@/components/ui/social-links";
import { RotatingFocus } from "@/components/home/rotating-focus";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();

  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-[72px]"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[39rem] opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]">
        <div className="absolute inset-0 grid-paper opacity-50" />
        <div className="absolute left-[8%] top-24 size-2 rounded-full bg-accent/40" />
        <div className="absolute right-[15%] top-40 size-1.5 rounded-full bg-copper/50" />
        <div className="absolute left-[48%] top-14 h-20 w-px bg-line" />
      </div>

      <div className="container-shell relative">
        <div className="grid min-h-[calc(100svh-72px)] items-center gap-14 py-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:py-20 xl:gap-24">
          <div className="relative z-10">
            <motion.div {...rise(0.04)}>
              <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-accent/20 bg-accent-soft/60 px-3.5 py-2">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-30" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent-deep dark:text-accent">
                  {site.availability}
                </span>
              </div>
            </motion.div>

            <motion.p
              {...rise(0.1)}
              className="mb-4 font-mono text-[9px] uppercase tracking-[0.18em] text-muted sm:text-[10px] sm:tracking-[0.22em]"
            >
              Kathmandu, Nepal
              <span className="hidden sm:inline"> · Physics → Data → AI</span>
            </motion.p>

            <motion.h1
              {...rise(0.16)}
              id="hero-heading"
              className="font-serif text-[clamp(4.2rem,12vw,8.8rem)] font-normal leading-[0.82] tracking-[-0.065em]"
            >
              <span className="block">Nishan</span>
              <span className="block pl-[0.06em] italic text-accent">
                Regmi<span className="not-italic text-copper">.</span>
              </span>
            </motion.h1>

            <motion.div
              {...rise(0.24)}
              className="mt-8 flex flex-col items-start gap-1.5 text-[13px] font-medium text-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-2 sm:text-sm"
            >
              <span>Data Science Graduate</span>
              <span className="hidden size-1 rounded-full bg-line sm:block" />
              <span>AI &amp; Machine Learning Enthusiast</span>
              <span className="hidden size-1 rounded-full bg-line sm:block" />
              <span className="font-serif text-base italic text-muted">
                Aspiring Researcher
              </span>
            </motion.div>

            <motion.p
              {...rise(0.3)}
              className="mt-6 max-w-[38rem] text-[15px] leading-[1.85] text-muted sm:text-base"
            >
              I am a Data Science graduate with a background in Physics and a
              strong interest in Artificial Intelligence, Machine Learning,
              Deep Learning, Computer Vision, and AI Agents. I am passionate
              about exploring intelligent systems and applying computational
              approaches to complex scientific and real-world problems.
            </motion.p>

            <motion.div {...rise(0.36)} className="mt-6">
              <RotatingFocus />
            </motion.div>

            <motion.div
              {...rise(0.42)}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/#research"
                className={cn(buttonBase, buttonVariants.primary)}
              >
                Explore research
                <ArrowRight className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5" />
              </Link>
              <Link
                href="/#projects"
                className={cn(buttonBase, buttonVariants.secondary)}
              >
                View projects
              </Link>
              <a
                href={site.cvPath}
                download
                className={cn(buttonBase, buttonVariants.ghost, "px-3")}
              >
                <Download className="size-4 text-accent" strokeWidth={1.8} />
                Download CV
              </a>
            </motion.div>

            <motion.div
              {...rise(0.5)}
              className="mt-9 flex flex-col gap-5 border-t border-line/80 pt-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <SocialLinks />
              <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
                <MapPin className="size-3.5 text-copper" strokeWidth={1.7} />
                {site.location}
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease }}
            className="relative mx-auto w-full max-w-[31rem] lg:ml-auto"
          >
            <div className="absolute -inset-5 -z-10 rounded-[2.8rem] bg-[radial-gradient(circle_at_60%_40%,rgba(29,107,87,0.16),transparent_65%)] blur-2xl" />
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-paper/10 bg-forest shadow-[0_35px_90px_-40px_rgba(6,24,18,0.65)] sm:aspect-[4/4.7]">
              <Image
                src="/gallery/nebula.jpg"
                alt="A deep space nebula, evoking the scientific imagery behind galaxy classification research"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 36vw"
                className="object-cover opacity-60 transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,22,17,0.3)_0%,rgba(6,22,17,0.1)_40%,rgba(6,22,17,0.92)_100%)]" />
              <div className="absolute inset-0 dot-paper opacity-20" />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-6">
                <div className="flex items-center gap-2 text-paper/70">
                  <Telescope className="size-3.5" strokeWidth={1.5} />
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em]">
                    Research atlas
                  </span>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-paper/45">
                  01 / 04
                </span>
              </div>

              <div className="absolute inset-0 grid place-items-center">
                <div className="relative size-[72%] max-w-[22rem]">
                  <div className="absolute inset-0 animate-orbit rounded-full border border-dashed border-paper/20">
                    <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-copper shadow-[0_0_18px_rgba(224,162,116,0.8)]" />
                  </div>
                  <div className="absolute inset-[12%] rounded-full border border-paper/15" />
                  <div className="absolute inset-[25%] rounded-full border border-paper/10" />
                  <div className="absolute inset-[25%] rounded-full bg-forest/25 backdrop-blur-[2px]" />

                  <span className="absolute left-1/2 top-[3%] -translate-x-1/2 font-mono text-[8px] uppercase tracking-[0.15em] text-paper/55">
                    Observe
                  </span>
                  <span className="absolute -right-[8%] top-1/2 -translate-y-1/2 rotate-90 font-mono text-[8px] uppercase tracking-[0.15em] text-paper/55">
                    Model
                  </span>
                  <span className="absolute bottom-[3%] left-1/2 -translate-x-1/2 font-mono text-[8px] uppercase tracking-[0.15em] text-paper/55">
                    Understand
                  </span>
                  <span className="absolute -left-[9%] top-[22%] -rotate-90 font-mono text-[8px] uppercase tracking-[0.15em] text-paper/55">
                    Ask
                  </span>

                  <div className="absolute inset-0 grid place-items-center">
                    <div className="relative grid size-[46%] place-items-center rounded-full border border-paper/25 bg-forest/55 shadow-[0_0_60px_rgba(123,206,177,0.12)] backdrop-blur-md">
                      <div className="absolute inset-2 rounded-full border border-dashed border-paper/15" />
                      <span className="font-serif text-[clamp(2.8rem,8vw,4.7rem)] italic leading-none tracking-[-0.08em] text-paper">
                        NR
                      </span>
                      <span className="absolute -bottom-4 whitespace-nowrap font-mono text-[7px] uppercase tracking-[0.18em] text-paper/45">
                        Est. in curiosity
                      </span>
                    </div>
                  </div>

                  <div className="absolute left-[1%] top-[18%] size-1.5 rounded-full bg-accent" />
                  <div className="absolute bottom-[19%] right-[2%] size-1 rounded-full bg-paper/50" />
                  <div className="absolute right-[17%] top-[8%] size-1 rounded-full bg-paper/30" />
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <div className="mb-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-paper/45">
                      Research focus
                    </p>
                    <p className="mt-1 font-serif text-lg leading-tight text-paper">
                      Scientific vision &amp; intelligent systems
                    </p>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-paper/20 text-paper/80">
                    <ArrowUpRight className="size-4" strokeWidth={1.5} />
                  </span>
                </div>
                <div className="grid grid-cols-3 divide-x divide-paper/10 border-t border-paper/10 pt-4">
                  <div className="pr-3">
                    <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-paper/35">
                      Dataset
                    </p>
                    <p className="mt-1 text-[11px] text-paper/70">Galaxy Zoo 2</p>
                  </div>
                  <div className="px-3">
                    <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-paper/35">
                      Focus
                    </p>
                    <p className="mt-1 text-[11px] text-paper/70">Vision · Agents</p>
                  </div>
                  <div className="pl-3">
                    <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-paper/35">
                      Next
                    </p>
                    <p className="mt-1 text-[11px] text-paper/70">PhD research</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-float-soft absolute -left-4 bottom-[10.5rem] hidden w-[13rem] rounded-2xl border border-line bg-surface/90 p-4 shadow-lift backdrop-blur-xl sm:block lg:-left-8 lg:w-40 xl:-left-10 xl:w-[13rem]">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-accent">
                Current question
              </p>
              <p className="mt-2 font-serif text-[17px] leading-[1.2] tracking-[-0.02em]">
                How do models see the shape of a galaxy?
              </p>
              <div className="mt-3 h-px w-full bg-line" />
              <p className="mt-2 text-[10px] text-muted">
                Computer vision · representation learning
              </p>
            </div>

            <div className="absolute -right-3 top-16 hidden rounded-full border border-line bg-surface/85 px-3.5 py-2 shadow-sm backdrop-blur sm:block">
              <span className="font-mono text-[8px] uppercase tracking-[0.13em] text-muted">
                Physics → AI
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease }}
          className="relative border-t border-line py-8 lg:py-10"
        >
          <div className="mb-7 flex items-center justify-between">
            <p className="eyebrow">The trajectory</p>
            <div className="flex items-center gap-2 text-[10px] text-muted">
              <span className="hidden sm:inline">Scroll to explore</span>
              <ArrowDown className="size-3.5 animate-bounce" strokeWidth={1.6} />
            </div>
          </div>
          <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((item, index) => (
              <div key={item.step} className="relative flex gap-4">
                <span className="mt-0.5 font-mono text-[10px] text-accent">
                  {item.step}
                </span>
                <div className="min-w-0 flex-1 border-t border-line pt-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-serif text-xl tracking-[-0.025em]">
                      {item.title}
                    </h2>
                    <span className="hidden font-mono text-[8px] uppercase tracking-[0.1em] text-muted xl:block">
                      {item.years}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-[16rem] text-xs leading-5 text-muted">
                    {item.detail}
                  </p>
                </div>
                {index < journey.length - 1 && (
                  <span className="absolute -right-3 top-2 hidden text-line lg:block">
                    <ArrowRight className="size-3" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
