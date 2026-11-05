import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { navItems, site } from "@/data/site";
import { SocialLinks } from "@/components/ui/social-links";

const footerLinks = navItems.filter((item) =>
  ["about", "research", "projects", "publications", "blog", "contact"].includes(
    item.id
  )
);

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-paper">
      <div
        className="pointer-events-none absolute -right-32 -top-56 size-[32rem] rounded-full border border-paper/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 -top-28 size-72 rounded-full border border-dashed border-paper/10"
        aria-hidden="true"
      />
      <div className="container-shell relative z-10 pb-8 pt-16 lg:pt-20">
        <div className="grid gap-12 border-b border-paper/10 pb-14 lg:grid-cols-[1.2fr_0.8fr_0.6fr]">
          <div>
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45">
              Let&apos;s think about hard problems
            </p>
            <Link
              href={`mailto:${site.email}`}
              className="group inline-flex items-baseline gap-3 font-serif text-[clamp(2rem,4.2vw,3.7rem)] leading-[0.98] tracking-[-0.04em] text-paper"
            >
              <span className="transition-colors group-hover:text-accent">
                {site.email}
              </span>
              <ArrowUpRight className="size-6 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <p className="mt-7 max-w-md text-sm leading-7 text-paper/55">
              I am always interested in research opportunities, AI and machine
              learning collaborations, and conversations that begin with a
              difficult question.
            </p>
            <SocialLinks variant="light" className="mt-7" />
          </div>

          <div>
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45">
              Explore
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {footerLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="link-underline text-sm text-paper/65 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45">
              Elsewhere
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-paper/65">
                <MapPin className="mt-1 size-3.5 shrink-0 text-accent" />
                {site.location}
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 text-sm text-paper/65 transition-colors hover:text-paper"
                >
                  <Mail className="size-3.5 text-accent" />
                  Email
                </a>
              </li>
              <li>
                <a
                  href={site.cvPath}
                  download
                  className="flex items-center gap-2.5 text-sm text-paper/65 transition-colors hover:text-paper"
                >
                  <ArrowUpRight className="size-3.5 text-accent" />
                  Curriculum vitae
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-2">
            <span className="font-serif text-[clamp(2.8rem,7vw,5.7rem)] font-normal leading-none tracking-[-0.05em] text-paper">
              Nishan
            </span>
            <span className="pb-1 font-serif text-[clamp(2.8rem,7vw,5.7rem)] font-normal italic leading-none tracking-[-0.05em] text-accent">
              Regmi
            </span>
          </div>
          <div className="space-y-1.5 sm:text-right">
            <p className="text-[11px] text-paper/45">
              © 2026 Nishan Regmi. All rights reserved.
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-paper/35">
              Built with curiosity, research, and technology.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
