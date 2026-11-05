"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { navItems, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { SocialLinks } from "@/components/ui/social-links";

export function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 14);
      setProgress(scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0);

      if (pathname !== "/") return;

      let current = "home";
      const marker = scrollTop + window.innerHeight * 0.28;
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= marker) {
          current = item.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const activeId =
    pathname.startsWith("/blog")
      ? "blog"
      : pathname.startsWith("/research")
        ? "research"
        : pathname.startsWith("/projects")
          ? "projects"
          : active;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled || open
            ? "border-b border-line/80 bg-background/82 shadow-[0_10px_40px_-30px_rgba(10,30,25,0.45)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div
          className="absolute inset-x-0 top-0 h-px origin-left bg-accent/60 transition-transform duration-150"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
        <div className="container-shell flex h-[72px] items-center justify-between gap-5">
          <Logo className="shrink-0" />

          <nav
            aria-label="Primary navigation"
            className="hidden min-w-0 flex-1 items-center justify-center xl:flex"
          >
            <ul className="flex items-center gap-[clamp(0.55rem,1.15vw,1.15rem)]">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative inline-flex items-center py-2 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors duration-300",
                      activeId === item.id
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300",
                        activeId === item.id ? "w-full" : "w-0"
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <a
              href={site.cvPath}
              download
              className="hidden h-9 items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 text-[11px] font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 sm:inline-flex"
            >
              <Download className="size-3.5 text-accent" strokeWidth={1.8} />
              CV
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-9 place-items-center rounded-full border border-line bg-surface/70 text-foreground transition-colors hover:border-accent/40 xl:hidden"
            >
              {open ? (
                <X className="size-4" strokeWidth={1.8} />
              ) : (
                <Menu className="size-4" strokeWidth={1.8} />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            className="fixed inset-0 z-40 overflow-y-auto bg-background/98 pt-[72px] backdrop-blur-2xl xl:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container-shell flex min-h-[calc(100svh-72px)] flex-col py-8">
              <div className="grid flex-1 grid-cols-2 content-start gap-x-5 gap-y-1 sm:grid-cols-3">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: reduceMotion ? 0 : 0.035 * index,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline justify-between gap-2 border-b border-line/70 py-3.5"
                    >
                      <span className="font-serif text-2xl tracking-[-0.03em] text-foreground transition-colors group-hover:text-accent">
                        {item.label}
                      </span>
                      <span className="font-mono text-[9px] text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="eyebrow mb-2">Get in touch</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="font-serif text-xl italic text-foreground underline decoration-line underline-offset-4 transition-colors hover:text-accent"
                  >
                    {site.email}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <SocialLinks iconOnly />
                  <a
                    href={site.cvPath}
                    download
                    className="inline-flex h-9 items-center gap-2 rounded-full bg-forest px-4 text-xs font-semibold text-paper transition-colors hover:bg-accent hover:text-paper dark:bg-accent-soft dark:text-accent-deep"
                  >
                    Download CV
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
