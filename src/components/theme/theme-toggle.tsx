"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative grid size-9 place-items-center overflow-hidden rounded-full border border-line bg-surface/70 text-muted transition-colors duration-300 hover:border-accent/40 hover:text-foreground",
        className
      )}
    >
      <Sun
        className={cn(
          "absolute size-4 transition-all duration-500",
          isDark ? "translate-y-0 rotate-0 opacity-100" : "translate-y-5 rotate-45 opacity-0"
        )}
        strokeWidth={1.7}
      />
      <Moon
        className={cn(
          "absolute size-4 transition-all duration-500",
          isDark ? "-translate-y-5 -rotate-45 opacity-0" : "translate-y-0 rotate-0 opacity-100"
        )}
        strokeWidth={1.7}
      />
    </button>
  );
}
