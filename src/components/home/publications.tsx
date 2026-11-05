import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileText,
  Quote,
} from "lucide-react";
import {
  publicationTracks,
  publications,
} from "@/data/publications";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { CopyCitation } from "@/components/publications/copy-citation";

export function Publications() {
  return (
    <section id="publications" className="section-pad">
      <div className="container-shell">
        <SectionHeading
          eyebrow="06 / Publications"
          title={
            <>
              Writing the work{" "}
              <span className="italic text-accent">into the record.</span>
            </>
          }
          description="Publication is part of the research process, not an afterthought. This space will grow as papers, preprints, and manuscripts become ready to share."
        />

        <Reveal>
          <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-line bg-surface/55 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-line bg-background/60">
                <BookOpen className="size-3.5 text-accent" strokeWidth={1.7} />
              </span>
              <div>
                <p className="text-sm font-medium">
                  Publications and research manuscripts will be added as they
                  become available.
                </p>
                <p className="mt-1 text-[11px] leading-5 text-muted">
                  For current work, see the thesis and project case studies.
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-line px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
              01 manuscript · 2026
            </span>
          </div>
        </Reveal>

        <div className="space-y-4">
          {publications.map((publication, index) => (
            <Reveal key={publication.title} delay={index * 0.07}>
              <article className="group relative overflow-hidden rounded-[1.6rem] border border-line bg-surface p-5 shadow-card transition-shadow duration-500 hover:shadow-lift sm:p-7 lg:p-8">
                <div className="absolute right-0 top-0 h-24 w-24 bg-[radial-gradient(circle_at_top_right,rgba(29,107,87,0.12),transparent_70%)]" />
                <div className="grid gap-7 lg:grid-cols-[0.22fr_0.78fr]">
                  <div className="lg:border-r lg:border-line lg:pr-7">
                    <span className="inline-flex rounded-full border border-accent/25 bg-accent-soft/55 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-accent-deep dark:text-accent">
                      {publication.type}
                    </span>
                    <p className="mt-4 font-serif text-3xl leading-none text-foreground">
                      {publication.year}
                    </p>
                    <p className="mt-2 font-mono text-[8px] uppercase leading-4 tracking-[0.1em] text-muted">
                      {publication.venue}
                    </p>
                    <p className="mt-5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
                      DOI
                    </p>
                    <p className="mt-1 text-[10px] text-muted">
                      Not yet assigned
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                        {publication.authors.join(" · ")}
                      </span>
                    </div>
                    <h3 className="mt-3 max-w-3xl font-serif text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.09] tracking-[-0.03em]">
                      {publication.title}
                    </h3>
                    <p className="mt-4 max-w-3xl text-[12.5px] leading-[1.8] text-muted">
                      {publication.abstract}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-line/80 pt-5">
                      <Link
                        href="/research/galaxy-classification#abstract"
                        className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-[11px] font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
                      >
                        Read abstract
                        <ArrowRight className="size-3.5" />
                      </Link>
                      <CopyCitation citation={publication.citation} />
                      <a
                        href={`mailto:${site.email}?subject=Thesis%20PDF%20request`}
                        className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[11px] font-semibold text-muted transition-colors hover:border-accent/40 hover:text-foreground"
                      >
                        <FileText className="size-3.5" />
                        Request thesis PDF
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {publicationTracks.map((track, index) => (
            <Reveal key={track.label} delay={index * 0.05}>
              <div className="flex h-full flex-col rounded-2xl border border-dashed border-line bg-surface/35 p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                    {track.label}
                  </p>
                  <Quote className="size-3.5 text-line" />
                </div>
                <p className="mt-4 font-serif text-xl leading-tight tracking-[-0.02em]">
                  {track.status}
                </p>
                <p className="mt-2 text-[11px] leading-[1.7] text-muted">
                  {track.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-mono text-[8px] uppercase tracking-[0.1em] text-accent">
                  In the research queue
                  <ArrowUpRight className="size-3" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
