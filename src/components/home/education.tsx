import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { education, educationBridge } from "@/data/education";
import { thesis } from "@/data/research";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Education() {
  return (
    <section id="education" className="section-pad">
      <div className="container-shell">
        <SectionHeading
          eyebrow="04 / Education"
          title={
            <>
              A path shaped by{" "}
              <span className="italic text-accent">two disciplines.</span>
            </>
          }
          description="Physics gave me the questions. Data science gave me another set of tools for answering them. The timeline is short, but the intellectual shift is the point."
        />

        <div className="grid gap-12 lg:grid-cols-[0.66fr_1.34fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-[2rem] bg-forest p-6 text-paper sm:p-8">
              <div className="absolute inset-0 dot-paper opacity-20" />
              <div className="absolute -right-16 -top-16 size-48 rounded-full border border-paper/10" />
              <div className="absolute -right-8 -top-8 size-32 rounded-full border border-dashed border-paper/10" />
              <div className="relative">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-paper/40">
                  / The throughline
                </p>
                <p className="mt-8 font-serif text-[clamp(1.8rem,3vw,2.55rem)] leading-[1.12] tracking-[-0.035em]">
                  Physics taught me to ask{" "}
                  <span className="italic text-accent">why.</span>
                  <br />
                  Data science taught me to ask{" "}
                  <span className="italic text-accent">how we know.</span>
                </p>
                <p className="mt-6 text-[13px] leading-[1.8] text-paper/50">
                  {educationBridge.detail}
                </p>

                <div className="relative mt-10 space-y-0">
                  <div className="absolute left-[15px] top-6 h-[calc(100%-3rem)] w-px bg-paper/15" />
                  {[
                    { label: "Physics", meta: "B.Sc. · 2016–2021" },
                    { label: "Data Science", meta: "M.Sc. · 2024–2026" },
                    { label: "AI Research", meta: "Next chapter" },
                  ].map((step, index) => (
                    <div key={step.label} className="relative flex items-center gap-4 py-3">
                      <span
                        className={cn(
                          "relative z-10 grid size-8 place-items-center rounded-full border text-[9px]",
                          index === 2
                            ? "border-copper/40 bg-copper/15 text-copper"
                            : "border-paper/20 bg-forest text-paper/60"
                        )}
                      >
                        0{index + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-paper/85">
                          {step.label}
                        </p>
                        <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-paper/35">
                          {step.meta}
                        </p>
                      </div>
                      {index < 2 && (
                        <ArrowDown className="ml-auto size-3.5 text-paper/20" />
                      )}
                      {index === 2 && (
                        <ArrowUpRight className="ml-auto size-3.5 text-copper" />
                      )}
                    </div>
                  ))}
                </div>

                <Link
                  href={thesis.href}
                  className="mt-8 inline-flex items-center gap-2 border-t border-paper/10 pt-5 text-xs font-medium text-paper/65 transition-colors hover:text-paper"
                >
                  Read the thesis behind the transition
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="relative">
            <div className="absolute bottom-4 left-[15px] top-4 w-px bg-line sm:left-[19px]" />
            <div className="space-y-10 sm:space-y-12">
              {education.map((entry, index) => (
                <Reveal key={entry.degree} delay={index * 0.08}>
                  <article className="relative pl-11 sm:pl-14">
                    <span
                      className={cn(
                        "absolute left-0 top-1 grid size-8 place-items-center rounded-full border bg-background sm:size-10",
                        entry.accent === "copper"
                          ? "border-copper/30 text-copper"
                          : "border-accent/30 text-accent"
                      )}
                    >
                      <GraduationCap className="size-4" strokeWidth={1.6} />
                    </span>

                    <div className="rounded-[1.5rem] border border-line bg-surface p-5 shadow-card sm:p-7">
                      <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-line bg-background/60 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
                              {entry.abbreviation}
                            </span>
                            <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                              {entry.period}
                            </span>
                          </div>
                          <h3 className="mt-3 font-serif text-[1.8rem] leading-[1.05] tracking-[-0.03em] sm:text-[2.1rem]">
                            {entry.degree}
                          </h3>
                          <p className="mt-1.5 text-sm font-medium">
                            {entry.institution}
                          </p>
                          <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-muted">
                            <MapPin className="size-3 text-copper" />
                            {entry.location}
                          </p>
                        </div>
                        <div className="shrink-0 rounded-xl border border-line bg-background/50 px-3.5 py-2.5 sm:text-right">
                          <p className="font-mono text-[7.5px] uppercase tracking-[0.11em] text-muted">
                            {entry.resultLabel}
                          </p>
                          <p className="mt-1 font-serif text-lg leading-none">
                            {entry.result}
                          </p>
                        </div>
                      </div>

                      <p className="mt-5 text-[13px] leading-[1.8] text-muted">
                        {entry.summary}
                      </p>

                      {entry.thesis && (
                        <div className="mt-5 rounded-xl border border-accent/20 bg-accent-soft/45 p-4">
                          <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-accent-deep dark:text-accent">
                            Master&apos;s thesis
                          </p>
                          <p className="mt-1.5 font-serif text-base leading-snug tracking-[-0.01em]">
                            {entry.thesis}
                          </p>
                          <Link
                            href={thesis.href}
                            className="mt-2.5 inline-flex items-center gap-1.5 text-[10px] font-semibold text-accent transition-colors hover:text-accent-deep dark:hover:text-accent-deep"
                          >
                            Explore the research
                            <ArrowRight className="size-3" />
                          </Link>
                        </div>
                      )}

                      <div className="mt-5 border-t border-line pt-4">
                        <p className="mb-2.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                          Relevant coursework &amp; interests
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {entry.coursework.map((course) => (
                            <span
                              key={course}
                              className="rounded-full border border-line bg-background/40 px-2.5 py-1 text-[10px] text-muted"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
