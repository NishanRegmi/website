import type { BlogPost } from "@/data/blog";

type BlogCoverProps = {
  variant: BlogPost["cover"];
  className?: string;
};

export function BlogCover({ variant, className = "" }: BlogCoverProps) {
  if (variant === "orbit") {
    return (
      <div className={`relative overflow-hidden bg-forest ${className}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,rgba(123,206,177,0.22),transparent_45%),radial-gradient(circle_at_30%_80%,rgba(224,162,116,0.14),transparent_40%)]" />
        <div className="absolute inset-0 dot-paper opacity-20" />
        <div className="absolute left-[57%] top-[52%] size-[15rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-paper/20 sm:size-[18rem]">
          <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-copper" />
        </div>
        <div className="absolute left-[57%] top-[52%] size-[9rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/10 sm:size-[11rem]" />
        <div className="absolute left-[57%] top-[52%] size-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/20 bg-paper/5 backdrop-blur-sm sm:size-24" />
        <span className="absolute left-[57%] top-[52%] -translate-x-1/2 -translate-y-1/2 font-serif text-4xl italic text-paper/80">
          φ
        </span>
        <span className="absolute left-5 top-5 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/45">
          Physics → AI
        </span>
        <span className="absolute bottom-5 right-5 font-mono text-[8px] uppercase tracking-[0.12em] text-paper/30">
          Personal essay
        </span>
      </div>
    );
  }

  if (variant === "vision") {
    return (
      <div className={`relative overflow-hidden bg-[#132923] ${className}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(224,162,116,0.16),transparent_42%),radial-gradient(circle_at_80%_75%,rgba(123,206,177,0.15),transparent_40%)]" />
        <div className="absolute inset-0 grid-paper opacity-20" />
        <div className="absolute left-1/2 top-1/2 grid w-[64%] -translate-x-1/2 -translate-y-1/2 grid-cols-4 gap-1.5">
          {Array.from({ length: 16 }).map((_, index) => (
            <span
              key={index}
              className={`aspect-square rounded-[3px] border ${
                index === 5 || index === 6 || index === 9 || index === 10
                  ? "border-accent/50 bg-accent/20"
                  : "border-paper/10 bg-paper/[0.04]"
              }`}
            />
          ))}
        </div>
        <span className="absolute left-5 top-5 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/45">
          Local vs global
        </span>
        <div className="absolute bottom-5 left-5 flex gap-1.5">
          <span className="rounded-full border border-paper/15 px-2 py-1 font-mono text-[7px] text-paper/45">
            CNN
          </span>
          <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-1 font-mono text-[7px] text-accent">
            ViT
          </span>
        </div>
      </div>
    );
  }

  if (variant === "agent") {
    return (
      <div className={`relative overflow-hidden bg-[#0c1d18] ${className}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(123,206,177,0.15),transparent_55%)]" />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 200" fill="none">
          <path
            d="M68 55 L160 100 L253 54 M160 100 L110 157 M160 100 L226 155"
            stroke="rgba(247,245,239,0.14)"
            strokeDasharray="3 5"
          />
          <circle cx="160" cy="100" r="34" stroke="rgba(123,206,177,0.16)" strokeDasharray="2 4" />
        </svg>
        <div className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent backdrop-blur">
          <span className="font-mono text-[10px]">AI</span>
        </div>
        {[
          { label: "plan", left: "12%", top: "22%" },
          { label: "tool", left: "73%", top: "21%" },
          { label: "observe", left: "27%", top: "72%" },
          { label: "act", left: "66%", top: "72%" },
        ].map((node) => (
          <span
            key={node.label}
            className="absolute rounded-full border border-paper/15 bg-paper/5 px-2.5 py-1 font-mono text-[7px] uppercase tracking-[0.08em] text-paper/50"
            style={{ left: node.left, top: node.top }}
          >
            {node.label}
          </span>
        ))}
        <span className="absolute left-5 top-5 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/45">
          Stateful systems
        </span>
      </div>
    );
  }

  if (variant === "reproducible") {
    return (
      <div className={`relative overflow-hidden bg-[#10241f] ${className}`}>
        <div className="absolute inset-0 grid-paper opacity-20" />
        <div className="absolute inset-x-[12%] top-1/2 -translate-y-1/2 rounded-xl border border-paper/15 bg-forest/60 p-4 shadow-2xl backdrop-blur">
          <div className="mb-3 flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-copper/80" />
            <span className="size-1.5 rounded-full bg-paper/20" />
            <span className="size-1.5 rounded-full bg-paper/20" />
            <span className="ml-auto font-mono text-[7px] text-paper/30">run.sh</span>
          </div>
          <div className="space-y-2 font-mono text-[8px] leading-4">
            <p className="text-accent">$ python train.py --seed 42</p>
            <p className="text-paper/45">→ loading config…</p>
            <p className="text-paper/45">→ environment pinned</p>
            <p className="text-paper/70">✓ metrics saved · run/2026-05-11</p>
          </div>
        </div>
        <span className="absolute left-5 top-5 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/45">
          Methods &amp; craft
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#16332a] ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(224,162,116,0.14),transparent_40%)]" />
      <div className="absolute inset-0 dot-paper opacity-20" />
      <div className="absolute left-[16%] top-1/2 w-[34%] -translate-y-1/2 rounded-lg border border-paper/10 bg-paper/[0.04] p-2.5">
        <p className="mb-2 font-mono text-[7px] uppercase tracking-[0.08em] text-paper/40">
          Predicted →
        </p>
        <div className="grid grid-cols-2 gap-1">
          <span className="aspect-square rounded-sm bg-accent/30" />
          <span className="aspect-square rounded-sm bg-paper/10" />
          <span className="aspect-square rounded-sm bg-paper/10" />
          <span className="aspect-square rounded-sm bg-copper/30" />
        </div>
      </div>
      <div className="absolute right-[12%] top-1/2 w-[28%] -translate-y-1/2">
        <svg viewBox="0 0 120 90" fill="none" className="w-full">
          <path d="M8 82 C35 70, 42 38, 70 30 S100 20, 114 8" stroke="rgba(123,206,177,0.7)" strokeWidth="1.5" />
          <path d="M8 82 L114 8" stroke="rgba(247,245,239,0.12)" strokeDasharray="3 4" />
          <circle cx="70" cy="30" r="2.5" fill="#7bceb1" />
        </svg>
        <p className="mt-2 text-right font-mono text-[7px] uppercase tracking-[0.08em] text-paper/35">
          ROC-AUC
        </p>
      </div>
      <span className="absolute left-5 top-5 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/45">
        Evaluation
      </span>
    </div>
  );
}
