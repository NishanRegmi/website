import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import {
  GithubIcon,
  LinkedinIcon,
  ScholarIcon,
} from "@/components/ui/brand-icons";

const iconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  scholar: ScholarIcon,
  mail: Mail,
};

type SocialLinksProps = {
  className?: string;
  iconOnly?: boolean;
  variant?: "default" | "light";
};

export function SocialLinks({
  className,
  iconOnly = false,
  variant = "default",
}: SocialLinksProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {site.socials.map((social) => {
        const Icon = iconMap[social.icon];
        return (
          <a
            key={social.label}
            href={social.href}
            target={social.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={social.href.startsWith("mailto:") ? undefined : "noreferrer"}
            aria-label={`${social.label}: ${social.handle}`}
            className={cn(
              "group inline-flex h-9 items-center justify-center gap-2 rounded-full border text-xs font-medium transition-all duration-300",
              iconOnly ? "w-9" : "px-3.5",
              variant === "light"
                ? "border-paper/15 bg-paper/5 text-paper/75 hover:border-paper/35 hover:bg-paper/10 hover:text-paper"
                : "border-line bg-surface/65 text-muted hover:-translate-y-0.5 hover:border-accent/40 hover:text-foreground"
            )}
          >
            <Icon className="size-3.5" strokeWidth={1.8} />
            {!iconOnly && <span>{social.label}</span>}
          </a>
        );
      })}
    </div>
  );
}
