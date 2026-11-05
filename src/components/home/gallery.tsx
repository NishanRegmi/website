"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  X,
} from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from "@/data/gallery";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";

type Filter = "All" | GalleryCategory;

const aspectClasses = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const filtered =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  const close = useCallback(() => setSelected(null), []);

  const changeFilter = (category: Filter) => {
    setFilter(category);
    setSelected(null);
  };

  const step = useCallback(
    (direction: number) => {
      setSelected((current) => {
        if (current === null) return current;
        return (current + direction + filtered.length) % filtered.length;
      });
    },
    [filtered.length]
  );

  useEffect(() => {
    if (selected === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [close, selected, step]);

  const activeItem = selected !== null ? filtered[selected] : null;

  return (
    <section
      id="gallery"
      className="section-pad border-y border-line/70 bg-surface/35"
    >
      <div className="container-shell">
        <SectionHeading
          eyebrow="10 / Gallery"
          title={
            <>
              A visual journal of{" "}
              <span className="italic text-accent">the journey.</span>
            </>
          }
          description="Fragments from research, workshops, conferences, and the spaces in between. A reminder that the work is made of people, places, and long afternoons."
        />

        <div className="mb-8 flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter gallery by category"
          >
            {(["All", ...galleryCategories] as Filter[]).map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => changeFilter(category)}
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
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
            {String(filtered.length).padStart(2, "0")} frames
          </p>
        </div>

        <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((item, index) => (
              <motion.div
                layout
                key={item.src}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.4,
                  delay: reduceMotion ? 0 : index * 0.03,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mb-4 break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setSelected(index)}
                  className="group relative block w-full overflow-hidden rounded-[1.15rem] border border-line bg-surface text-left shadow-card transition-shadow duration-500 hover:shadow-lift"
                  aria-label={`Open image: ${item.caption}`}
                >
                  <div className={cn("relative overflow-hidden", aspectClasses[item.aspect])}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-forest/10 opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
                    <span className="absolute left-3.5 top-3.5 rounded-full border border-paper/15 bg-forest/35 px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-paper/65 backdrop-blur-md">
                      {item.category}
                    </span>
                    <span className="absolute right-3.5 top-3.5 grid size-8 translate-y-1 place-items-center rounded-full border border-paper/20 bg-forest/30 text-paper opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <Expand className="size-3.5" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="font-serif text-xl leading-none tracking-[-0.02em] text-paper">
                        {item.caption}
                      </p>
                      <p className="mt-1.5 max-w-sm text-[9.5px] leading-4 text-paper/50 opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                        {item.note}
                      </p>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-8 text-center font-mono text-[8px] uppercase tracking-[0.1em] text-muted/70">
          Selected frames from research, workshops, and the road between.
        </p>
      </div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="fixed inset-0 z-[70] grid place-items-center bg-forest/95 p-4 backdrop-blur-xl sm:p-8"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              autoFocus
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-paper/20 bg-paper/5 text-paper transition-colors hover:bg-paper/10 sm:right-6 sm:top-6"
              aria-label="Close image viewer"
            >
              <X className="size-5" />
            </button>

            <motion.button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
              className="absolute left-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-paper/15 bg-forest/30 text-paper/70 transition-colors hover:bg-paper/10 hover:text-paper sm:left-6"
              aria-label="Previous image"
            >
              <ArrowLeft className="size-5" />
            </motion.button>
            <motion.button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
              className="absolute right-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-paper/15 bg-forest/30 text-paper/70 transition-colors hover:bg-paper/10 hover:text-paper sm:right-6"
              aria-label="Next image"
            >
              <ArrowRight className="size-5" />
            </motion.button>

            <motion.figure
              key={activeItem.src}
              initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-4xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative mx-auto max-h-[72svh] aspect-[4/3] w-full overflow-hidden rounded-xl border border-paper/15 shadow-2xl">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="95vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mx-auto mt-5 flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.13em] text-accent">
                    {activeItem.category}
                  </p>
                  <p className="mt-1 font-serif text-2xl text-paper">
                    {activeItem.caption}
                  </p>
                  <p className="mt-1 text-xs text-paper/50">{activeItem.note}</p>
                </div>
                <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-paper/30">
                  Image · {activeItem.credit} · {String((selected ?? 0) + 1).padStart(2, "0")} /{" "}
                  {String(filtered.length).padStart(2, "0")}
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
