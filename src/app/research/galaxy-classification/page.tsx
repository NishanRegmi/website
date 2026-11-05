import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Layers3,
  Microscope,
  ScanEye,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import {
  researchQuestions,
  thesis,
  thesisMethod,
  thesisModels,
} from "@/data/research";
import { publications } from "@/data/publications";
import { site } from "@/data/site";
import { CopyCitation } from "@/components/publications/copy-citation";
import { buttonBase, buttonVariants, cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Galaxy Image Classification — Research",
  description:
    "Master's thesis by Nishan Regmi comparing CNN, ResNet50, Vision Transformer, and Hybrid CNN–ViT models on Galaxy Zoo 2 galaxy image classification.",
  alternates: { canonical: "/research/galaxy-classification" },
  openGraph: {
    title: "Galaxy Image Classification — Nishan Regmi",
    description:
      "A comparative study of CNN, ResNet50, ViT, and Hybrid CNN–ViT models on Galaxy Zoo 2.",
    url: `${site.url}/research/galaxy-classification`,
  },
};

function MiniHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-6">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-[clamp(1.8rem,4vw,2.7rem)] leading-[1.05] tracking-[-0.035em]">
        {title}
      </h2>
    </div>
  );
}

export default function GalaxyResearchPage() {
  const publication = publications[0];

  return (
    <>
      <PageHero
        backHref="/#research"
        backLabel="Research overview"
        eyebrow="Research / Master's thesis · 2026"
        title={
          <>
            Reading galaxies through{" "}
            <span className="italic text-accent">four visual architectures.</span>
          </>
        }
        description="A controlled comparison of CNN, ResNet50, Vision Transformer, and Hybrid CNN–ViT models for spiral-versus-smooth galaxy classification on Galaxy Zoo 2."
        meta={
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-accent/25 bg-accent-soft/60 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.11em] text-accent-deep dark:text-accent">
              Computer Vision
            </span>
            <span className="rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.11em] text-muted">
              Deep Learning
            </span>
            <span className="rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.11em] text-muted">
              Scientific ML
            </span>
            <span className="rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.11em] text-muted">
              Tribhuvan University
            </span>
          </div>
        }
      />

      <section className="section-pad">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[1fr_18rem] lg:gap-16">
            <div className="min-w-0">
              <div id="abstract">
                <MiniHeading eyebrow="Abstract" title="The question in brief" />
                <div className="relative rounded-[1.5rem] border border-line bg-surface p-5 shadow-card sm:p-7">
                  <span className="absolute right-6 top-4 font-serif text-6xl italic leading-none text-accent/15">
                    “
                  </span>
                  <p className="relative font-serif text-[1.2rem] leading-[1.65] tracking-[-0.01em] text-foreground/90 sm:text-[1.35rem]">
                    {thesis.abstract}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4">
                    {thesis.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="inline-flex items-start gap-1.5 rounded-full border border-line bg-background/50 px-3 py-1.5 text-[10px] text-muted"
                      >
                        <CheckCircle2 className="mt-0.5 size-3 shrink-0 text-accent" />
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <MiniHeading
                  eyebrow="Motivation"
                  title="What the comparison is really asking"
                />
                <div className="space-y-4">
                  {researchQuestions.map((question, index) => (
                    <div
                      key={question}
                      className="flex gap-4 rounded-xl border border-line bg-surface/45 p-4"
                    >
                      <span className="font-mono text-[10px] text-accent">
                        0{index + 1}
                      </span>
                      <p className="text-[13px] leading-[1.75] text-muted">
                        {question}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <figure className="mt-12 overflow-hidden rounded-[1.5rem] border border-line bg-forest">
                <div className="relative aspect-[16/8]">
                  <Image
                    src="/gallery/nebula.jpg"
                    alt="A deep space nebula, representing the Galaxy Zoo 2 image domain"
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/45">
                        Dataset
                      </p>
                      <p className="mt-1 font-serif text-2xl text-paper">
                        Galaxy Zoo 2
                      </p>
                    </div>
                    <p className="max-w-sm text-[10.5px] leading-5 text-paper/50">
                      Citizen-science labels of galaxy morphology, used here for
                      a spiral-versus-smooth classification task.
                    </p>
                  </div>
                </div>
              </figure>

              <div className="mt-12">
                <MiniHeading eyebrow="Method" title="How the study was built" />
                <div className="grid gap-3 sm:grid-cols-2">
                  {thesisMethod.map((step) => (
                    <div
                      key={step.number}
                      className="rounded-xl border border-line bg-surface/45 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] text-accent">
                          {step.number}
                        </span>
                        <Microscope className="size-3.5 text-line" />
                      </div>
                      <h3 className="mt-3 font-serif text-lg tracking-[-0.02em]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[11.5px] leading-[1.7] text-muted">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <MiniHeading
                  eyebrow="Architectures"
                  title="Four ways of seeing an image"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  {thesisModels.map((model, index) => (
                    <div
                      key={model.name}
                      className="group rounded-xl border border-line bg-surface p-4 transition-all duration-300 hover:border-accent/30 hover:shadow-card"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] text-muted">
                          0{index + 1}
                        </span>
                        <ScanEye className="size-3.5 text-accent/60" />
                      </div>
                      <h3 className="mt-3 font-serif text-xl tracking-[-0.025em]">
                        {model.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-accent">
                        {model.label}
                      </p>
                      <p className="mt-2 text-[11px] leading-[1.7] text-muted">
                        {model.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <MiniHeading
                  eyebrow="Evaluation"
                  title="What gets measured"
                />
                <div className="rounded-[1.5rem] bg-forest p-5 text-paper sm:p-7">
                  <p className="max-w-2xl text-[12.5px] leading-[1.8] text-paper/50">
                    Accuracy alone can hide the shape of failure. The study
                    reports a broader set of metrics so that class-level
                    behaviour, ranking quality, and error patterns remain
                    visible.
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-paper/10 bg-paper/10 sm:grid-cols-3">
                    {thesis.metrics.map((metric) => (
                      <div key={metric} className="bg-forest p-4">
                        <Layers3 className="size-3.5 text-accent" />
                        <p className="mt-2.5 text-xs text-paper/75">{metric}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 text-[10px] leading-5 text-paper/35">
                    Full result tables and training details are available in the
                    thesis manuscript. Please request a copy or get in touch to
                    discuss the work.
                  </p>
                </div>
              </div>

              <div className="mt-12 rounded-[1.5rem] border border-line bg-surface p-5 sm:p-7">
                <p className="eyebrow">Cite this work</p>
                <h2 className="mt-3 font-serif text-2xl tracking-[-0.03em]">
                  Comparative Study of CNN, ResNet50, ViT and Hybrid CNN–ViT
                </h2>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-forest p-4 font-mono text-[9px] leading-5 text-paper/60">
                  {publication.citation}
                </pre>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <CopyCitation citation={publication.citation} />
                  <Link
                    href="/#publications"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[11px] font-semibold text-muted transition-colors hover:border-accent/40 hover:text-foreground"
                  >
                    Publication record
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>

              <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-accent/20 bg-accent-soft/45 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-accent-deep dark:text-accent">
                    Research conversation
                  </p>
                  <p className="mt-1.5 max-w-xl font-serif text-2xl leading-tight tracking-[-0.03em]">
                    Interested in vision models, scientific imagery, or
                    reproducible comparison?
                  </p>
                </div>
                <Link
                  href="/#contact"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-5 py-3 text-[11px] font-semibold text-paper transition-all hover:-translate-y-0.5 hover:bg-accent"
                >
                  Get in touch
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>

            <aside className="order-first lg:order-none">
              <div className="lg:sticky lg:top-28">
                <div className="rounded-[1.5rem] border border-line bg-surface p-5 shadow-card">
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                    At a glance
                  </p>
                  <dl className="mt-4 divide-y divide-line">
                    {[
                      ["Area", thesis.area],
                      ["Institution", thesis.institution],
                      ["Year", thesis.year],
                      ["Dataset", thesis.dataset],
                      ["Task", thesis.task],
                    ].map(([label, value]) => (
                      <div key={label} className="py-3 first:pt-0 last:pb-0">
                        <dt className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-muted">
                          {label}
                        </dt>
                        <dd className="mt-1 text-[11.5px] leading-5 text-foreground/80">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-5 space-y-2">
                    <a
                      href={`mailto:${site.email}?subject=Galaxy%20classification%20thesis%20PDF%20request`}
                      className={cn(buttonBase, buttonVariants.primary, "w-full")}
                    >
                      <FileText className="size-3.5" />
                      Request thesis PDF
                    </a>
                    <Link
                      href="/#projects"
                      className={cn(buttonBase, buttonVariants.secondary, "w-full")}
                    >
                      Related project
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-dashed border-line p-4">
                  <p className="font-mono text-[8px] uppercase tracking-[0.11em] text-muted">
                    Models
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {thesis.models.map((model) => (
                      <span
                        key={model}
                        className="rounded-full bg-surface-2/65 px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-[0.04em] text-muted"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
