"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/data/projects";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectVisual } from "@/components/projects/project-visual";

type Filter = "All" | ProjectCategory;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const reduceMotion = useReducedMotion();

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

  return (
    <section id="projects" className="section-pad">
      <div className="container-shell">
        <SectionHeading
          eyebrow="03 / Projects"
          title={
            <>
              Ideas made{" "}
              <span className="italic text-accent">tangible.</span>
            </>
          }
          description="Research prototypes and applied systems across computer vision, retrieval, speech, and agentic workflows. Each project begins with a question and ends with something that can be inspected."
        />

        <div className="mb-9 flex flex-col gap-5 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter projects by category"
          >
            {(["All", ...projectCategories] as Filter[]).map((category) => {
              const count =
                category === "All"
                  ? projects.length
                  : projects.filter((project) =>
                      project.categories.includes(category)
                    ).length;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-[10px] font-semibold transition-all duration-300",
                    filter === category
                      ? "border-forest bg-forest text-paper dark:border-accent-soft dark:bg-accent-soft dark:text-accent-deep"
                      : "border-line bg-transparent text-muted hover:border-accent/40 hover:text-foreground"
                  )}
                >
                  {category}
                  <span
                    className={cn(
                      "ml-1.5 font-mono text-[8px]",
                      filter === category ? "opacity-55" : "opacity-40"
                    )}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
            Showing {String(filtered.length).padStart(2, "0")} of{" "}
            {String(projects.length).padStart(2, "0")} projects
          </p>
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project, index) => (
              <motion.article
                layout
                key={project.slug}
                initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.4,
                  delay: reduceMotion ? 0 : index * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-[1.6rem] border border-line bg-surface shadow-card transition-shadow duration-500 hover:shadow-lift"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`View case study: ${project.title}`}
                  className="relative block aspect-[16/10] overflow-hidden border-b border-line"
                >
                  <ProjectVisual variant={project.visual} />
                  <span className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/10" />
                  <span className="absolute bottom-4 right-4 grid size-9 translate-y-1 place-items-center rounded-full border border-paper/20 bg-forest/30 text-paper opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="size-4" strokeWidth={1.6} />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                      {project.categories.slice(0, 2).join(" · ")}
                    </span>
                    <span className="font-mono text-[8px] text-muted">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-[1.65rem] leading-[1.06] tracking-[-0.03em]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 max-w-[34rem] text-[12.5px] leading-[1.7] text-muted">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-line bg-background/40 px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-[0.05em] text-muted"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-line/80 pt-5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/link inline-flex items-center gap-1.5 text-[11px] font-semibold text-foreground transition-colors hover:text-accent"
                    >
                      Read case study
                      <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-0.5" />
                    </Link>
                    <div className="flex items-center gap-1">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} on GitHub`}
                          className="grid size-8 place-items-center rounded-full border border-line text-muted transition-all hover:border-accent/40 hover:text-foreground"
                        >
                          <GithubIcon className="size-3.5" />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="grid size-8 place-items-center rounded-full border border-line text-muted transition-all hover:border-accent/40 hover:text-foreground"
                        >
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-surface/55 p-5 sm:flex-row sm:items-center">
          <p className="max-w-xl text-xs leading-6 text-muted">
            More experiments live in notebooks, repositories, and half-finished
            ideas. The case studies here focus on the questions, methods, and
            lessons rather than only the final result.
          </p>
          <a
            href="https://github.com/NishanRegmi"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-foreground transition-colors hover:text-accent"
          >
            <GithubIcon className="size-3.5" />
            Browse GitHub
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
