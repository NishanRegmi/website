import Image from "next/image";
import {
  Bot,
  Database,
  FileText,
  MessageSquareText,
  Mic,
  Network,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectVisualProps = {
  variant: Project["visual"];
};

export function ProjectVisual({ variant }: ProjectVisualProps) {
  if (variant === "galaxy") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-forest">
        <Image
          src="/gallery/nebula.jpg"
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover opacity-75 transition-transform duration-[1.4s] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/25 to-forest/20" />
        <div className="absolute inset-0 dot-paper opacity-30" />
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-paper/15 bg-forest/25 px-3 py-1.5 backdrop-blur-md">
          <span className="size-1.5 rounded-full bg-copper" />
          <span className="font-mono text-[8px] uppercase tracking-[0.13em] text-paper/70">
            Galaxy Zoo 2 · Vision
          </span>
        </div>
        <div className="absolute right-4 top-4 font-mono text-[8px] tracking-[0.12em] text-paper/45">
          01 / 04
        </div>

        <div className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 sm:size-52">
          <div className="absolute inset-0 rounded-full border border-dashed border-paper/25" />
          <div className="absolute inset-[14%] rounded-full border border-paper/15" />
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-paper/15" />
          <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-paper/15" />
          <div className="absolute left-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/30 bg-paper/5 backdrop-blur-sm" />
          <div className="absolute left-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper shadow-[0_0_18px_rgba(247,245,239,0.8)]" />
          <span className="absolute -top-5 left-1/2 -translate-x-1/2 font-mono text-[7px] uppercase tracking-[0.12em] text-paper/50">
            Spiral
          </span>
          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 font-mono text-[7px] uppercase tracking-[0.12em] text-paper/50">
            Smooth
          </span>
          <span className="absolute right-0 top-1/2 size-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-accent" />
        </div>

        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.13em] text-paper/40">
              Spiral vs smooth
            </p>
            <p className="mt-1 font-serif text-xl italic leading-none text-paper">
              Seeing structure at scale.
            </p>
          </div>
          <span className="rounded-full border border-paper/15 px-2.5 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-paper/55">
            CNN · ViT
          </span>
        </div>
      </div>
    );
  }

  if (variant === "rag") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#102a25]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(123,206,177,0.18),transparent_42%),radial-gradient(circle_at_88%_78%,rgba(224,162,116,0.15),transparent_38%)]" />
        <div className="absolute inset-0 grid-paper opacity-25" />
        <div className="absolute left-4 top-4 font-mono text-[8px] uppercase tracking-[0.13em] text-paper/45">
          Retrieval augmented generation
        </div>

        <div className="absolute left-[8%] top-[26%] w-[38%] -rotate-6 rounded-lg border border-paper/10 bg-paper/[0.07] p-3 shadow-xl backdrop-blur-sm">
          <div className="flex items-center gap-2 border-b border-paper/10 pb-2">
            <FileText className="size-3.5 text-paper/45" />
            <span className="font-mono text-[8px] text-paper/45">paper.pdf</span>
          </div>
          <div className="mt-2 space-y-1.5">
            <span className="block h-1 w-full rounded-full bg-paper/15" />
            <span className="block h-1 w-4/5 rounded-full bg-paper/10" />
            <span className="block h-1 w-full rounded-full bg-paper/10" />
            <span className="block h-1 w-2/3 rounded-full bg-accent/40" />
          </div>
        </div>

        <div className="absolute left-[38%] top-[23%] w-[28%] rotate-3 rounded-lg border border-paper/10 bg-paper/[0.05] p-3 shadow-xl backdrop-blur-sm">
          <div className="flex items-center gap-2 border-b border-paper/10 pb-2">
            <Database className="size-3.5 text-accent/70" />
            <span className="font-mono text-[8px] text-paper/45">vectors</span>
          </div>
          <div className="mt-2 grid grid-cols-5 gap-1">
            {Array.from({ length: 15 }).map((_, i) => (
              <span
                key={i}
                className="aspect-square rounded-[2px] bg-paper/10"
                style={{ opacity: 0.25 + (i % 5) * 0.08 }}
              />
            ))}
          </div>
        </div>

        <div className="absolute bottom-[17%] right-[8%] w-[48%] rounded-xl border border-paper/15 bg-forest/65 p-3.5 shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-full bg-accent/15 text-accent">
              <Sparkles className="size-3" />
            </span>
            <div>
              <p className="font-mono text-[7px] uppercase tracking-[0.11em] text-paper/35">
                Grounded answer
              </p>
              <p className="mt-0.5 text-[9.5px] text-paper/75">
                According to the retrieved context…
              </p>
            </div>
          </div>
          <div className="mt-2.5 flex items-center gap-1.5 rounded-md border border-paper/10 bg-paper/5 px-2 py-1.5">
            <span className="size-1 rounded-full bg-accent" />
            <span className="font-mono text-[7px] uppercase tracking-[0.08em] text-paper/40">
              3 sources · page 12
            </span>
          </div>
        </div>

        <div className="absolute right-[11%] top-[15%] grid size-10 place-items-center rounded-full border border-paper/10 bg-paper/5 text-paper/50 backdrop-blur">
          <MessageSquareText className="size-4" />
        </div>
      </div>
    );
  }

  if (variant === "agent") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0d1f1a]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(123,206,177,0.13),transparent_55%)]" />
        <div className="absolute inset-0 dot-paper opacity-30" />
        <div className="absolute left-4 top-4 font-mono text-[8px] uppercase tracking-[0.13em] text-paper/45">
          LangGraph · Agent workflow
        </div>
        <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-paper/10 bg-paper/5 px-2 py-1">
          <span className="size-1 rounded-full bg-accent animate-pulse-soft" />
          <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-paper/40">
            Running
          </span>
        </div>

        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 400 250"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M96 98 L184 125 L282 90 M184 125 L170 196 M282 90 L308 177 M96 98 L74 170"
            stroke="rgba(247,245,239,0.16)"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
          <circle cx="184" cy="125" r="42" stroke="rgba(123,206,177,0.2)" strokeDasharray="2 4" />
        </svg>

        <div className="absolute left-[49%] top-[39%] grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-accent/30 bg-accent/10 text-accent shadow-[0_0_35px_rgba(123,206,177,0.12)] backdrop-blur">
          <Bot className="size-7" strokeWidth={1.4} />
        </div>

        {[
          { label: "Plan", x: "14%", y: "28%", icon: Network },
          { label: "Retrieve", x: "67%", y: "22%", icon: Database },
          { label: "Act", x: "24%", y: "62%", icon: Wrench },
          { label: "Observe", x: "65%", y: "62%", icon: MessageSquareText },
        ].map((node) => (
          <div
            key={node.label}
            className="absolute flex items-center gap-1.5 rounded-lg border border-paper/10 bg-paper/[0.05] px-2.5 py-1.5 backdrop-blur"
            style={{ left: node.x, top: node.y }}
          >
            <node.icon className="size-3 text-paper/50" strokeWidth={1.6} />
            <span className="font-mono text-[7px] uppercase tracking-[0.08em] text-paper/50">
              {node.label}
            </span>
          </div>
        ))}

        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between rounded-lg border border-paper/10 bg-forest/35 p-3 backdrop-blur">
          <div>
            <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-paper/35">
              State
            </p>
            <p className="mt-1 text-[10px] text-paper/70">
              Reasoning → tool call → observation
            </p>
          </div>
          <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-accent">
            Step 03
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#10231f]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(123,206,177,0.16),transparent_42%),radial-gradient(circle_at_80%_80%,rgba(224,162,116,0.12),transparent_35%)]" />
      <div className="absolute inset-0 grid-paper opacity-25" />
      <div className="absolute left-4 top-4 flex items-center gap-2">
        <Mic className="size-3.5 text-accent" strokeWidth={1.7} />
        <span className="font-mono text-[8px] uppercase tracking-[0.13em] text-paper/50">
          Whisper · Speech to text
        </span>
      </div>
      <div className="absolute right-4 top-4 font-mono text-[8px] text-paper/35">
        00:42
      </div>

      <div className="absolute inset-x-[9%] top-[31%] flex h-24 items-center justify-center gap-[3px]">
        {[
          16, 30, 49, 64, 41, 23, 55, 78, 62, 34, 20, 43, 71, 84, 59, 32,
          48, 66, 47, 27, 40, 58, 36, 22, 50, 73, 55, 31, 18, 38, 61, 44,
          26, 17, 33, 52, 39, 21,
        ].map((height, index) => (
          <span
            key={index}
            className="w-[2px] shrink-0 rounded-full bg-paper/40"
            style={{
              height: `${height}%`,
              opacity: 0.35 + height / 150,
              backgroundColor:
                index > 12 && index < 26 ? "rgba(123,206,177,0.75)" : undefined,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-x-[9%] bottom-[18%] rounded-xl border border-paper/10 bg-forest/50 p-3.5 backdrop-blur">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 font-mono text-[7px] text-accent">[00:41]</span>
          <p className="text-[11px] leading-5 text-paper/80">
            “And that is how a spoken idea becomes a searchable line of text.”
          </p>
        </div>
        <div className="mt-2.5 flex items-center justify-between border-t border-paper/10 pt-2.5">
          <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-paper/30">
            English · auto punctuated
          </span>
          <span className="rounded-full bg-accent/10 px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.08em] text-accent">
            Export .srt
          </span>
        </div>
      </div>
    </div>
  );
}
