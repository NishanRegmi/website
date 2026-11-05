import {
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Sparkles,
  Terminal,
} from "lucide-react";
import { skillGroups, workingPrinciples } from "@/data/skills";
import { learningNote } from "@/data/certifications";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const skillIcons = {
  code: Code2,
  brain: BrainCircuit,
  sparkles: Sparkles,
  chart: BarChart3,
  terminal: Terminal,
  cloud: Cloud,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="section-pad border-y border-line/70 bg-surface/35"
    >
      <div className="container-shell">
        <SectionHeading
          eyebrow="05 / Skills"
          title={
            <>
              A toolkit for moving from{" "}
              <span className="italic text-accent">question to evidence.</span>
            </>
          }
          description="I use these tools to build experiments, inspect behaviour, and communicate what a model has actually learned. This is a map of capability, not a ranked list."
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[group.icon];
            return (
              <Reveal key={group.title} delay={index * 0.045}>
                <div className="group relative flex h-full min-h-[14.5rem] flex-col overflow-hidden rounded-[1.4rem] border border-line bg-surface p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-card sm:p-6">
                  <div className="absolute right-5 top-5 font-mono text-[9px] text-muted/60">
                    0{index + 1}
                  </div>
                  <span className="grid size-10 place-items-center rounded-xl border border-line bg-background/60 text-accent transition-colors duration-300 group-hover:bg-accent-soft">
                    <Icon className="size-4.5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-6 font-serif text-[1.35rem] leading-[1.08] tracking-[-0.025em]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-[1.7] text-muted">
                    {group.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 border-t border-line/80 pt-4">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-full bg-background/65 px-2.5 py-1.5 text-[10px] font-medium text-foreground/85"
                      >
                        <span className="size-1 rounded-full bg-accent/70" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.4rem] bg-forest p-6 text-paper sm:p-8">
              <div className="absolute inset-0 grid-paper opacity-20" />
              <div className="relative">
                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-paper/40">
                  How I work
                </p>
                <div className="mt-6 grid gap-6 sm:grid-cols-3">
                  {workingPrinciples.map((principle) => (
                    <div key={principle.number} className="border-t border-paper/15 pt-4">
                      <span className="font-mono text-[8px] text-accent">
                        {principle.number}
                      </span>
                      <h4 className="mt-2 text-sm font-semibold text-paper/90">
                        {principle.title}
                      </h4>
                      <p className="mt-1.5 text-[11px] leading-[1.7] text-paper/45">
                        {principle.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="flex h-full flex-col justify-between rounded-[1.4rem] border border-copper/20 bg-copper-soft/45 p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-copper" />
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-copper">
                    Currently learning
                  </p>
                </div>
                <h3 className="mt-4 font-serif text-2xl leading-[1.1] tracking-[-0.03em]">
                  The edge of the map is still moving.
                </h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-copper/15 pt-4">
                {learningNote.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-copper/20 bg-background/30 px-3 py-1.5 text-[10px] text-foreground/75"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
