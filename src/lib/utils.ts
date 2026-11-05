import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const buttonBase =
  "group/button inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold tracking-[-0.01em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

export const buttonVariants = {
  primary:
    "bg-forest px-5 py-3 text-paper shadow-[0_10px_30px_-12px_rgba(10,30,25,0.55)] hover:-translate-y-0.5 hover:bg-accent hover:text-paper hover:shadow-[0_16px_35px_-14px_rgba(31,111,94,0.55)] dark:bg-paper dark:text-forest dark:hover:bg-accent-soft dark:hover:text-accent-deep",
  secondary:
    "border border-line bg-surface/70 px-5 py-3 text-foreground backdrop-blur hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface",
  ghost:
    "px-4 py-3 text-muted transition-colors hover:bg-surface-2 hover:text-foreground",
  light:
    "bg-paper px-5 py-3 text-forest shadow-[0_10px_30px_-12px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 hover:bg-accent-soft",
  outlineLight:
    "border border-paper/20 bg-paper/5 px-5 py-3 text-paper hover:-translate-y-0.5 hover:border-paper/40 hover:bg-paper/10",
} as const;

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
