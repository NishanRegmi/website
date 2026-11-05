import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock3,
  Database,
  MapPin,
  Sparkles,
} from "lucide-react";
import { experiences } from "@/data/experience";
import { site } from "@/data/site";
import { buttonBase, buttonVariants, cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-pad border-y border-line/70 bg-surface/35"
    >
      <div className="container-shell">
        <SectionHeading
          eyebrow="07 / Experience"
          title={
            <>
              Where method meets{" "}
              <span className="italic text-accent">real-world data.</span>
            </>
          }
          description="Working with data at scale taught me that model quality is inseparable from data quality. It is also where I learned to appreciate the invisible operational work behind intelligent systems."
        />

        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-[1.8rem] bg-forest p-6 text-paper sm:p-8">
              <div className="absolute inset-0 grid-paper opacity-20" />
              <div className="absolute -bottom-20 -right-16 size-56 rounded-full border border-paper/10" />
              <div className="relative">
                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-paper/40">
                  A working belief
                </p>
                <blockquote className="mt-7 font-serif text-[clamp(1.8rem,3.2vw,2.7rem)] leading-[1.1] tracking-[-0.035em]">
                  “Intelligence is only as reliable as the{" "}
                  <span className="italic text-accent">data underneath it.</span>”
                </blockquote>
                <p className="mt-5 max-w-sm text-[12.5px] leading-[1.8] text-paper/45">
                  This experience gives me a ground-level view of how AI systems
                  are made: the labelling decisions, edge cases, quality checks,
                  and human judgement that never appear in a model card.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3 border-t border-paper/10 pt-6">
                  <div>
                    <Database className="size-4 text-accent" strokeWidth={1.6} />
                    <p className="mt-3 font-serif text-2xl leading-none">Scale</p>
                    <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-paper/35">
                      Large-scale workflows
                    </p>
                  </div>
                  <div>
                    <Sparkles className="size-4 text-copper" strokeWidth={1.6} />
                    <p className="mt-3 font-serif text-2xl leading-none">Quality</p>
                    <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-paper/35">
                      The hidden layer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <div className="relative border-l border-line pl-7 sm:pl-10">
              {experiences.map((experience) => (
                <Reveal key={experience.company}>
                  <div className="relative">
                    <span className="absolute -left-[39px] top-7 size-3 rounded-full border-2 border-background bg-accent ring-1 ring-accent/25 sm:-left-[49px]" />
                    <article className="rounded-[1.5rem] border border-line bg-surface p-5 shadow-card sm:p-7">
                      <div className="flex flex-col gap-5 border-b border-line pb-5 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-4">
                          <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-forest font-serif text-sm text-paper">
                            CF
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-serif text-2xl tracking-[-0.03em]">
                                {experience.company}
                              </h3>
                              {experience.current && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-accent/25 bg-accent-soft/60 px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.09em] text-accent-deep dark:text-accent">
                                  <span className="size-1 rounded-full bg-accent animate-pulse-soft" />
                                  Current
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-sm font-medium text-foreground/85">
                              {experience.role}
                            </p>
                            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
                              {experience.type}
                            </p>
                          </div>
                        </div>
                        <div className="space-y-1.5 sm:text-right">
                          <p className="inline-flex items-center gap-1.5 text-[11px] text-muted sm:flex">
                            <Clock3 className="size-3 text-copper" />
                            {experience.period}
                          </p>
                          <p className="flex items-center gap-1.5 text-[11px] text-muted sm:justify-end">
                            <MapPin className="size-3 text-copper" />
                            {experience.location}
                          </p>
                        </div>
                      </div>

                      <p className="mt-5 max-w-2xl text-[13px] leading-[1.8] text-muted">
                        {experience.summary}
                      </p>

                      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                        {experience.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-[11.5px] leading-[1.65] text-foreground/75"
                          >
                            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={1.8} />
                            {highlight}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-4">
                        {experience.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-line bg-background/50 px-2.5 py-1 text-[9.5px] text-muted"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </article>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.08}>
              <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-line bg-surface/45 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-line bg-background/60">
                    <Building2 className="size-3.5 text-accent" strokeWidth={1.7} />
                  </span>
                  <div>
                    <p className="text-sm font-medium">Building toward research</p>
                    <p className="mt-1 max-w-xl text-[11px] leading-5 text-muted">
                      I am looking for research environments where data quality,
                      rigorous evaluation, and intelligent systems are treated as
                      connected problems.
                    </p>
                  </div>
                </div>
                <a
                  href={`mailto:${site.email}?subject=Research%20opportunity`}
                  className={cn(buttonBase, buttonVariants.secondary, "shrink-0")}
                >
                  Get in touch
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
