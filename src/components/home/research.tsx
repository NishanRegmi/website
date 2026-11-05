import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  BrainCircuit,
  FileText,
  ScanEye,
  Workflow,
} from "lucide-react";
import { researchInterests, thesis, thesisModels } from "@/data/research";
import { buttonBase, buttonVariants, cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const researchIcons = {
  brain: BrainCircuit,
  vision: ScanEye,
  atom: Atom,
  workflow: Workflow,
};

export function Research() {
  return (
    <section
      id="research"
      className="section-pad border-y border-line/70 bg-surface/35"
    >
      <div className="container-shell">
        <SectionHeading
          eyebrow="02 / Research"
          title={
            <>
              Questions at the edge of what{" "}
              <span className="italic text-accent">machines understand.</span>
            </>
          }
          description="My interests are connected by a single concern: how intelligent systems represent, reason about, and act upon complex information — and how we can evaluate them honestly."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {researchInterests.map((interest, index) => {
            const Icon = researchIcons[interest.icon];
            return (
              <Reveal key={interest.number} delay={index * 0.055}>
                <article className="group relative flex h-full min-h-[19.5rem] flex-col overflow-hidden rounded-[1.4rem] border border-line bg-surface p-5 shadow-[0_1px_0_rgba(255,255,255,0.5)_inset] transition-all duration-500 hover:-translate-y-1 hover:border-accent/35 hover:shadow-lift sm:p-6">
                  <div className="pointer-events-none absolute -right-10 -top-12 size-32 rounded-full bg-accent-soft/70 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-accent-soft" />
                  <div className="relative flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-2xl border border-line bg-background/70 text-accent transition-colors duration-300 group-hover:border-accent/30 group-hover:bg-accent-soft">
                      <Icon className="size-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.14em] text-muted">
                      {interest.number}
                    </span>
                  </div>
                  <div className="relative mt-7 flex-1">
                    <h3 className="max-w-[15rem] font-serif text-[1.45rem] leading-[1.08] tracking-[-0.03em]">
                      {interest.title}
                    </h3>
                    <p className="mt-3 text-[12.5px] leading-[1.7] text-muted">
                      {interest.description}
                    </p>
                  </div>
                  <div className="relative mt-6 flex flex-wrap gap-1.5 border-t border-line/80 pt-4">
                    {interest.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-background/60 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.06em] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-20 lg:mt-28">
          <Reveal>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-copper" />
                <span className="eyebrow">Selected research</span>
              </div>
              <Link
                href="/#publications"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-foreground"
              >
                Browse publications
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <article className="relative overflow-hidden rounded-[2rem] bg-forest text-paper shadow-[0_40px_100px_-50px_rgba(7,29,22,0.65)]">
              <div className="pointer-events-none absolute inset-0 grid-paper opacity-[0.18]" />
              <div className="pointer-events-none absolute -left-24 -top-40 size-[30rem] rounded-full bg-accent/15 blur-[100px]" />
              <div className="pointer-events-none absolute -right-24 bottom-0 size-[26rem] rounded-full bg-copper/10 blur-[100px]" />

              <div className="relative grid lg:grid-cols-[1.16fr_0.84fr]">
                <div className="p-6 sm:p-9 lg:p-12">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-paper/15 bg-paper/5 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.13em] text-paper/70">
                      {thesis.eyebrow}
                    </span>
                    <span className="rounded-full border border-copper/25 bg-copper/10 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.13em] text-copper">
                      {thesis.area}
                    </span>
                  </div>

                  <h3 className="mt-8 max-w-[37rem] font-serif text-[clamp(1.9rem,4vw,3.35rem)] font-normal leading-[1.02] tracking-[-0.04em]">
                    A comparative study of{" "}
                    <span className="italic text-accent">CNN, ResNet50, ViT</span>{" "}
                    and Hybrid CNN–ViT on galaxy image classification
                  </h3>

                  <p className="mt-6 max-w-[39rem] text-[13px] leading-[1.8] text-paper/55 sm:text-sm">
                    Can modern visual architectures see the structure of a
                    galaxy differently? This thesis compares four models on the
                    Galaxy Zoo 2 dataset, with attention to classification
                    behaviour, evaluation, and the trade-offs between local
                    feature learning and global context.
                  </p>

                  <dl className="mt-8 grid max-w-[36rem] grid-cols-2 gap-x-6 gap-y-4 border-y border-paper/10 py-5 sm:grid-cols-4">
                    <div>
                      <dt className="font-mono text-[8px] uppercase tracking-[0.13em] text-paper/35">
                        Dataset
                      </dt>
                      <dd className="mt-1 text-xs text-paper/80">Galaxy Zoo 2</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[8px] uppercase tracking-[0.13em] text-paper/35">
                        Task
                      </dt>
                      <dd className="mt-1 text-xs text-paper/80">Spiral vs smooth</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[8px] uppercase tracking-[0.13em] text-paper/35">
                        Models
                      </dt>
                      <dd className="mt-1 text-xs text-paper/80">4 architectures</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[8px] uppercase tracking-[0.13em] text-paper/35">
                        Year
                      </dt>
                      <dd className="mt-1 text-xs text-paper/80">2026</dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href={thesis.href}
                      className={cn(buttonBase, buttonVariants.light)}
                    >
                      View research
                      <ArrowUpRight className="size-4 transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
                    </Link>
                    <Link
                      href={`${thesis.href}#abstract`}
                      className={cn(buttonBase, buttonVariants.outlineLight)}
                    >
                      <FileText className="size-4" strokeWidth={1.7} />
                      Read abstract
                    </Link>
                    <Link
                      href="/#publications"
                      className="inline-flex items-center gap-1.5 px-1 py-2 text-xs font-medium text-paper/55 transition-colors hover:text-paper"
                    >
                      View thesis entry
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="relative border-t border-paper/10 p-5 sm:p-8 lg:border-l lg:border-t-0">
                  <div className="relative overflow-hidden rounded-2xl border border-paper/10 bg-paper/[0.035] p-4 sm:p-5">
                    <div className="relative mb-4 flex items-center justify-between">
                      <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/45">
                        Model constellation
                      </span>
                      <span className="font-mono text-[8px] text-paper/30">
                        Fig. 02
                      </span>
                    </div>

                    <div className="relative mb-5 h-28 overflow-hidden rounded-xl border border-paper/10">
                      <Image
                        src="/gallery/nebula.jpg"
                        alt="Nebula image representing the Galaxy Zoo 2 dataset"
                        fill
                        sizes="(max-width: 1024px) 90vw, 30vw"
                        className="object-cover opacity-60"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3.5">
                        <div>
                          <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-paper/45">
                            Input domain
                          </p>
                          <p className="mt-0.5 font-serif text-lg italic text-paper">
                            Galaxy morphology
                          </p>
                        </div>
                        <span className="size-1.5 rounded-full bg-copper" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      {thesisModels.map((model, index) => (
                        <div
                          key={model.name}
                          className="group/model flex items-center gap-3 rounded-lg border border-transparent px-2.5 py-2.5 transition-colors hover:border-paper/10 hover:bg-paper/[0.04]"
                        >
                          <span className="font-mono text-[8px] text-paper/30">
                            0{index + 1}
                          </span>
                          <span className="grid size-7 shrink-0 place-items-center rounded-full border border-paper/15 bg-paper/5">
                            <span className="size-1.5 rounded-full bg-accent/80 transition-transform group-hover/model:scale-150" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-semibold text-paper/90">
                                {model.name}
                              </p>
                              <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-paper/35">
                                {model.label}
                              </span>
                            </div>
                            <p className="mt-0.5 truncate text-[9.5px] text-paper/40">
                              {model.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 border-t border-paper/10 pt-4">
                      <p className="mb-2.5 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/35">
                        Evaluation
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {thesis.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="rounded-full border border-paper/10 px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.04em] text-paper/55"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
