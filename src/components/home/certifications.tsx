import { Award, BadgeCheck, CalendarDays, Cpu, Sparkles } from "lucide-react";
import { certifications } from "@/data/certifications";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const certIcons = {
  sparkles: Sparkles,
  cpu: Cpu,
};

export function Certifications() {
  return (
    <section id="certifications" className="section-pad">
      <div className="container-shell">
        <SectionHeading
          eyebrow="08 / Certifications"
          title={
            <>
              Structured learning,{" "}
              <span className="italic text-accent">applied.</span>
            </>
          }
          description="Programs that gave me foundations, vocabulary, and hands-on practice — from the mathematics of machine learning to the satisfying reality of a circuit that finally works."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {certifications.map((certification, index) => {
            const Icon = certIcons[certification.icon];
            return (
              <Reveal key={certification.title} delay={index * 0.07}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-surface p-5 shadow-card transition-all duration-500 hover:-translate-y-0.5 hover:shadow-lift sm:p-7">
                  <div
                    className={`absolute -right-16 -top-20 size-56 rounded-full blur-3xl ${
                      index === 0 ? "bg-accent/10" : "bg-copper/10"
                    }`}
                  />
                  <div className="relative flex items-start justify-between">
                    <span
                      className={`grid size-12 place-items-center rounded-2xl border ${
                        index === 0
                          ? "border-accent/20 bg-accent-soft/65 text-accent"
                          : "border-copper/20 bg-copper-soft/65 text-copper"
                      }`}
                    >
                      <Icon className="size-5" strokeWidth={1.5} />
                    </span>
                    <div className="text-right">
                      <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                        Credential
                      </p>
                      <p className="mt-1 font-mono text-[9px] text-foreground/70">
                        NR-{index === 0 ? "AI" : "ROB"}-{certification.date.slice(-4)}
                      </p>
                    </div>
                  </div>

                  <p className="relative mt-7 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    {certification.issuer}
                  </p>
                  <h3 className="relative mt-2 font-serif text-[clamp(1.7rem,3vw,2.35rem)] leading-[1.06] tracking-[-0.03em]">
                    {certification.title}
                  </h3>

                  <div className="relative mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10.5px] text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="size-3 text-copper" />
                      {certification.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BadgeCheck className="size-3 text-accent" />
                      {certification.duration}
                    </span>
                  </div>

                  <p className="relative mt-4 text-[12.5px] leading-[1.75] text-muted">
                    {certification.description}
                  </p>

                  <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-line/80 pt-4">
                    {certification.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-line bg-background/45 px-2.5 py-1 text-[9.5px] text-foreground/70"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <div className="relative mt-auto flex items-center justify-between gap-4 pt-6">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.09em] text-muted">
                      <Award className="size-3.5 text-copper" />
                      {certification.credential}
                    </span>
                    <a
                      href={`mailto:${site.email}?subject=Certificate%20request%20-%20${encodeURIComponent(certification.title)}`}
                      className="text-[10px] font-semibold text-accent transition-colors hover:text-accent-deep dark:hover:text-accent-deep"
                    >
                      Request certificate
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
