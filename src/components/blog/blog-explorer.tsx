"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, X } from "lucide-react";
import {
  blogCategories,
  blogPosts,
  type BlogCategory,
} from "@/data/blog";
import { cn } from "@/lib/utils";
import { PostCard } from "@/components/blog/post-card";

type Filter = "All" | BlogCategory;

export function BlogExplorer() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const reduceMotion = useReducedMotion();

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCategory = filter === "All" || post.category === filter;
      const matchesQuery =
        !value ||
        [post.title, post.description, post.category, ...post.tags]
          .join(" ")
          .toLowerCase()
          .includes(value);
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  const availableCategories = useMemo(
    () =>
      blogCategories.filter((category) =>
        blogPosts.some((post) => post.category === category)
      ),
    []
  );

  return (
    <div>
      <div className="mb-10 flex flex-col gap-5 border-b border-line pb-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search essays, topics, or tags…"
              aria-label="Search blog posts"
              className="h-11 w-full rounded-full border border-line bg-surface/65 pl-11 pr-11 text-[12px] text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-accent/50 focus:bg-surface"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
            {String(results.length).padStart(2, "0")} of{" "}
            {String(blogPosts.length).padStart(2, "0")} essays
          </p>
        </div>

        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter posts by category"
        >
          {(["All", ...availableCategories] as Filter[]).map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[10px] font-semibold transition-all duration-300",
                filter === category
                  ? "border-forest bg-forest text-paper dark:border-accent-soft dark:bg-accent-soft dark:text-accent-deep"
                  : "border-line text-muted hover:border-accent/40 hover:text-foreground"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {results.map((post, index) => (
            <motion.div
              layout
              key={post.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{
                duration: 0.35,
                delay: reduceMotion ? 0 : index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <PostCard post={post} className="h-full" />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {results.length === 0 && (
        <div className="rounded-2xl border border-dashed border-line py-20 text-center">
          <p className="font-serif text-2xl tracking-[-0.02em]">
            No notes found.
          </p>
          <p className="mt-2 text-xs text-muted">
            Try a different search term or category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("All");
            }}
            className="mt-5 rounded-full border border-line px-4 py-2 text-[11px] font-semibold transition-colors hover:border-accent/40"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
