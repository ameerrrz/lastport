import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/portfolio";
import { cn } from "../utils/cn";

export function Footer() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const top = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <footer className="relative border-t border-white/[0.07] px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center gap-2.5 md:justify-start">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 font-display text-sm font-bold text-ink-950">
                  AM
                </span>
                <span className="font-display text-base font-semibold text-white">
                  {profile.name}
                </span>
              </div>
              <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-slate-500">
                {profile.role} — building reliable software across code, data and networks.
              </p>
            </div>

            <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {navLinks.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500 transition-colors hover:text-cyan-300"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex gap-3">
              {[
                { href: `mailto:${profile.email}`, label: "✉" },
                { href: `tel:${profile.phoneHref}`, label: "☎" },
                { href: profile.linkedin, label: "in" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] font-mono text-sm text-slate-400 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 sm:flex-row">
            <p className="font-mono text-[11px] text-slate-600">
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
            <p className="font-mono text-[11px] text-slate-600">
              Designed & built with <span className="text-cyan-400">React</span> +{" "}
              <span className="text-violet-400">Tailwind</span>
            </p>
          </div>
        </div>
      </footer>

      <button
        onClick={top}
        aria-label="Back to top"
        className={cn(
          "fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-lg text-ink-950 shadow-[0_10px_30px_-8px_rgba(34,211,238,0.8)] transition-all duration-400 hover:scale-110",
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
        )}
      >
        ↑
      </button>
    </>
  );
}
