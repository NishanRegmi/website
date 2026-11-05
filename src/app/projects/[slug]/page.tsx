import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
  Target,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { PageHero } from "@/components/layout/page-hero";
import { ProjectVisual } from "@/components/projects/project-visual";
import { buttonBase, buttonVariants, cn } from "@/lib/utils";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

// Static params are known at build time; allow the navigation to block while
// the case study renders rather than requiring an instant static shell.
export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — Nishan Regmi`,
      description: project.summary,
      url: `${site.url}/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <PageHero
        backHref="/#projects"
        backLabel="All projects"
        eyebrow={`Project / ${project.year}`}
        title={
          <>
            {project.title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="italic text-accent">
              {project.title.split(" ").slice(-1)}
            </span>
          </>
        }
        description={project.summary}
        meta={
          <div className="flex flex-wrap items-center gap-2">
            {project.categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted"
              >
                {category}
              </span>
            ))}
            <span className="size-0.5 rounded-full bg-line" />
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
              {project.year}
            </span>
          </div>
        }
      />

      <section className="section-pad">
        <div className="container-shell">
          <div className="overflow-hidden rounded-[1.7rem] border border-line shadow-card">
            <div className="aspect-[16/8]">
              <ProjectVisual variant={project.visual} />
            </div>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_18rem] lg:gap-16">
            <div className="min-w-0">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Target className="size-4 text-accent" />
                    <p className="eyebrow">Overview</p>
                  </div>
                  <p className="mt-4 text-[13px] leading-[1.85] text-muted">
                    {project.overview}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <Lightbulb className="size-4 text-copper" />
                    <p className="eyebrow">Challenge</p>
                  </div>
                  <p className="mt-4 text-[13px] leading-[1.85] text-muted">
                    {project.challenge}
                  </p>
                </div>
              </div>

              <div className="mt-12">
                <p className="eyebrow">Approach</p>
                <h2 className="mt-3 font-serif text-[clamp(1.9rem,4vw,2.8rem)] leading-[1.04] tracking-[-0.035em]">
                  What I built, and why.
                </h2>
                <div className="mt-6 space-y-3">
                  {project.approach.map((step, index) => (
                    <div
                      key={step}
                      className="flex gap-4 rounded-xl border border-line bg-surface/50 p-4 sm:p-5"
                    >
                      <span className="font-mono text-[10px] text-accent">
                        0{index + 1}
                      </span>
                      <p className="text-[12.5px] leading-[1.75] text-muted">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 rounded-[1.5rem] bg-forest p-6 text-paper sm:p-8">
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/40">
                  Outcome
                </p>
                <p className="mt-4 max-w-2xl font-serif text-[clamp(1.3rem,2.5vw,1.8rem)] leading-[1.35] tracking-[-0.02em] text-paper/90">
                  {project.outcome}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-paper/10 pt-5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(buttonBase, buttonVariants.light)}
                    >
                      <GithubIcon className="size-4" />
                      View on GitHub
                    </a>
                  )}
                  <Link
                    href="/#contact"
                    className={cn(buttonBase, buttonVariants.outlineLight)}
                  >
                    Discuss this project
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </div>

              {project.metrics && (
                <div className="mt-12">
                  <p className="eyebrow">At a glance</p>
                  <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="bg-surface p-4">
                        <p className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-muted">
                          {metric.label}
                        </p>
                        <p className="mt-2 text-xs font-semibold leading-5 text-foreground/80">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside>
              <div className="lg:sticky lg:top-28">
                <div className="rounded-[1.5rem] border border-line bg-surface p-5 shadow-card">
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                    Technologies
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-line bg-background/45 px-2.5 py-1 text-[9.5px] text-muted"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-line pt-5">
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                      Project type
                    </p>
                    <ul className="mt-3 space-y-2">
                      {["Research prototype", "Applied AI system", "Open to discussion"].map(
                        (item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-[10.5px] text-muted"
                          >
                            <CheckCircle2 className="size-3 text-accent" />
                            {item}
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-line pt-5">
                    <Link
                      href="/#projects"
                      className="inline-flex items-center gap-2 text-[10px] font-semibold text-muted transition-colors hover:text-foreground"
                    >
                      <ArrowLeft className="size-3.5" />
                      All projects
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-16 border-t border-line pt-7">
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                  Next project
                </p>
                <p className="mt-2 font-serif text-2xl tracking-[-0.03em] transition-colors group-hover:text-accent sm:text-3xl">
                  {nextProject.title}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-muted transition-colors group-hover:text-foreground">
                Read case study
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
