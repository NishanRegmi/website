import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { blogPosts, getPost } from "@/data/blog";
import { site } from "@/data/site";
import { PageHero } from "@/components/layout/page-hero";
import { BlogCover } from "@/components/blog/blog-cover";
import { PostCard } from "@/components/blog/post-card";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

// Static params are known at build time; allow the navigation to block while
// the article renders rather than requiring an instant static shell.
export const instant = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return { title: "Essay not found" };

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${site.url}/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [site.name],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const related = blogPosts
    .filter((item) => item.slug !== post.slug)
    .sort((a, b) => {
      const aScore = a.category === post.category ? 1 : 0;
      const bScore = b.category === post.category ? 1 : 0;
      return bScore - aScore;
    })
    .slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: site.name,
      url: site.url,
    },
    publisher: {
      "@type": "Person",
      name: site.name,
    },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <PageHero
        backHref="/blog"
        backLabel="All essays"
        eyebrow={`${post.category} / Essay`}
        title={post.title}
        description={post.description}
        meta={
          <div className="flex flex-wrap items-center gap-4 border-t border-line pt-5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            <span>{post.displayDate}</span>
            <span className="size-0.5 rounded-full bg-line" />
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-3" />
              {post.readingTime}
            </span>
            <span className="size-0.5 rounded-full bg-line" />
            <span>By {site.name}</span>
          </div>
        }
      />

      <article className="section-pad">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl">
            <BlogCover
              variant={post.cover}
              className="aspect-[16/9] rounded-[1.3rem] border border-line shadow-card"
            />

            <div className="article-prose mt-10 sm:mt-12">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {post.content}
              </ReactMarkdown>
            </div>

            <div className="mt-12 flex flex-wrap gap-2 border-t border-line pt-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[10px] text-muted"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-line bg-surface/55 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full border border-line bg-forest font-serif text-sm italic text-paper">
                  NR
                </span>
                <div>
                  <p className="text-sm font-semibold">{site.name}</p>
                  <p className="mt-0.5 text-[11px] text-muted">
                    Data Science · AI research · Nepal
                  </p>
                </div>
              </div>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 text-[11px] font-semibold text-accent transition-colors hover:text-accent-deep dark:hover:text-accent-deep"
              >
                Discuss this essay
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-[11px] font-semibold text-muted transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" />
                Back to all essays
              </Link>
              <Link
                href="/#research"
                className="inline-flex items-center gap-2 text-[11px] font-semibold text-muted transition-colors hover:text-foreground"
              >
                Explore the research
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-line/70 bg-surface/35 section-pad">
        <div className="container-shell">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Keep reading</p>
              <h2 className="mt-3 font-serif text-3xl tracking-[-0.03em]">
                Related notes
              </h2>
            </div>
            <Link
              href="/blog"
              className="hidden items-center gap-1.5 text-[11px] font-semibold text-muted transition-colors hover:text-foreground sm:inline-flex"
            >
              All essays
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <PostCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </>
  );
}
