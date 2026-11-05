"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { heroFocus } from "@/data/site";

export function RotatingFocus() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroFocus.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div className="inline-flex min-h-9 max-w-full items-center gap-2.5 rounded-full border border-line bg-surface/60 px-3.5 py-2 backdrop-blur-sm">
      <Sparkles className="size-3.5 shrink-0 text-accent" strokeWidth={1.7} />
      <span className="hidden font-mono text-[9px] uppercase tracking-[0.13em] text-muted min-[380px]:inline">
        Currently exploring
      </span>
      <span className="relative inline-flex h-5 min-w-[7.5rem] items-center overflow-hidden text-[13px] font-semibold text-foreground min-[380px]:min-w-[8.5rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={heroFocus[index]}
            initial={reduceMotion ? false : { y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { y: -14, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center whitespace-nowrap"
          >
            {heroFocus[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}
