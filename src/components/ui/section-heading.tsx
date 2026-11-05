import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 lg:mb-16",
        align === "center" && "mx-auto max-w-3xl text-center",
        className
      )}
    >
      <Reveal>
        <div
          className={cn(
            "mb-5 flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          <span className="size-1.5 rounded-full bg-accent" />
          <span className="eyebrow">{eyebrow}</span>
          <span className="h-px w-10 bg-line" />
        </div>
      </Reveal>
      <div
        className={cn(
          "grid items-end gap-5",
          description && align === "left" && "lg:grid-cols-[1.25fr_0.75fr]",
          align === "center" && "justify-items-center"
        )}
      >
        <Reveal delay={0.04}>
          <h2
            className={cn(
              "font-serif text-[clamp(2.4rem,5vw,4.3rem)] font-normal leading-[0.96] tracking-[-0.045em]",
              titleClassName
            )}
          >
            {title}
          </h2>
        </Reveal>
        {description && (
          <Reveal delay={0.1}>
            <p
              className={cn(
                "max-w-xl text-[15px] leading-7 text-muted lg:pb-1.5",
                align === "center" && "mx-auto text-center"
              )}
            >
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
