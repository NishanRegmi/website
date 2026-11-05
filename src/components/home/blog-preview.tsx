import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredBlogPosts } from "@/data/blog";
import { buttonBase, buttonVariants, cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { PostCard } from "@/components/blog/post-card";

export function BlogPreview() {
  const [lead, ...rest] = featuredBlogPosts;

  return (
    <section id="blog" className="section-pad">
      <div className="container-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="09 / Blog"
            title={
              <>
                Notes from the{" "}
                <span className="italic text-accent">research path.</span>
              </>
            }
            description="Writing is how I test whether I understand something. These essays are working notes on methods, questions, and the process of learning in public."
            className="mb-0 lg:mb-0"
          />
          <Reveal delay={0.12} className="shrink-0 lg:pb-1.5">
            <Link
              href="/blog"
              className={cn(buttonBase, buttonVariants.secondary)}
            >
              Visit the journal
              <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.14fr_0.86fr]">
          <Reveal>
            <PostCard post={lead} featured className="h-full" />
          </Reveal>
          <div className="grid gap-5">
            {rest.slice(0, 2).map((post, index) => (
              <Reveal key={post.slug} delay={0.07 + index * 0.06}>
                <PostCard post={post} layout="horizontal" className="h-full" />
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="flex items-center justify-between rounded-[1.3rem] border border-dashed border-line bg-surface/35 p-5">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                    The archive
                  </p>
                  <p className="mt-1 font-serif text-xl tracking-[-0.02em]">
                    More notes as the work develops.
                  </p>
                </div>
                <Link
                  href="/blog"
                  aria-label="Browse all blog posts"
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent/40 hover:text-foreground"
                >
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
