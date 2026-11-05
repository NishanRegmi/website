import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/data/blog";
import { cn } from "@/lib/utils";
import { BlogCover } from "@/components/blog/blog-cover";

type PostCardProps = {
  post: BlogPost;
  layout?: "grid" | "horizontal";
  featured?: boolean;
  className?: string;
};

export function PostCard({
  post,
  layout = "grid",
  featured = false,
  className,
}: PostCardProps) {
  if (layout === "horizontal") {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className={cn(
          "group grid overflow-hidden rounded-[1.3rem] border border-line bg-surface shadow-card transition-all duration-500 hover:-translate-y-0.5 hover:shadow-lift sm:grid-cols-[0.42fr_0.58fr]",
          className
        )}
      >
        <BlogCover
          variant={post.cover}
          className="min-h-[10rem] border-b border-line sm:min-h-full sm:border-b-0 sm:border-r"
        />
        <div className="flex flex-col p-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[8px] uppercase tracking-[0.1em]">
            <span className="text-accent">{post.category}</span>
            <span className="size-0.5 rounded-full bg-line" />
            <span className="text-muted">{post.displayDate}</span>
          </div>
          <h3 className="mt-3 font-serif text-[1.45rem] leading-[1.08] tracking-[-0.03em] transition-colors group-hover:text-accent">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-[11.5px] leading-[1.7] text-muted">
            {post.description}
          </p>
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-line/80 pt-4">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold">
              Read essay
              <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="font-mono text-[8px] text-muted">
              {post.readingTime}
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-[1.4rem] border border-line bg-surface shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift",
        className
      )}
    >
      <BlogCover
        variant={post.cover}
        className={cn(
          "border-b border-line",
          featured ? "aspect-[16/10]" : "aspect-[16/9]"
        )}
      />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[8px] uppercase tracking-[0.1em]">
          <span className="text-accent">{post.category}</span>
          <span className="size-0.5 rounded-full bg-line" />
          <span className="text-muted">{post.displayDate}</span>
        </div>
        <h3
          className={cn(
            "mt-3 font-serif leading-[1.05] tracking-[-0.03em] transition-colors group-hover:text-accent",
            featured ? "text-[clamp(1.7rem,3vw,2.4rem)]" : "text-[1.5rem]"
          )}
        >
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-[12.5px] leading-[1.75] text-muted">
          {post.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line/80 pt-5">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold">
            Read essay
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="font-mono text-[8px] text-muted">
            {post.readingTime}
          </span>
        </div>
      </div>
    </Link>
  );
}
