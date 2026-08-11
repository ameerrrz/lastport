import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/portfolio";
import { useScrollSpy } from "../hooks/usePortfolio";
import { cn } from "../utils/cn";

const ids = navLinks.map((l) => l.id);

export function Nav() {
  const { active, progress, scrolled } = useScrollSpy(ids);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" });
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <nav
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6",
            scrolled
              ? "glass mx-3 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)] sm:mx-6"
              : "mx-3 border border-transparent bg-transparent sm:mx-6",
          )}
        >
          <button
            onClick={() => go("home")}
            className="group flex items-center gap-2.5"
            aria-label="Home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 font-display text-sm font-bold text-ink-950">
              AM
              <span className="absolute inset-0 rounded-xl bg-cyan-400/50 animate-pulse-ring" />
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-wide text-white sm:block">
              {profile.name}
              <span className="block font-mono text-[10px] font-normal tracking-[0.2em] text-cyan-300/80">
                DEVELOPER
              </span>
            </span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300",
                    active === l.id ? "text-ink-950" : "text-slate-300 hover:text-cyan-200",
                  )}
                >
                  {active === l.id && (
                    <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-cyan-300 to-cyan-400" />
                  )}
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="hidden rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-[13px] font-semibold text-cyan-200 transition-all hover:bg-cyan-400 hover:text-ink-950 sm:inline-block"
            >
              Hire me
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-xl border border-white/10 bg-white/5 lg:hidden"
              aria-label="Menu"
            >
              <span
                className={cn(
                  "h-[2px] w-5 bg-cyan-300 transition-all duration-300",
                  open && "translate-y-[7px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "h-[2px] w-5 bg-cyan-300 transition-all duration-300",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "h-[2px] w-5 bg-cyan-300 transition-all duration-300",
                  open && "-translate-y-[7px] -rotate-45",
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-30 flex flex-col items-center justify-center gap-2 bg-ink-950/95 backdrop-blur-xl transition-all duration-400 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        {navLinks.map((l, i) => (
          <button
            key={l.id}
            onClick={() => go(l.id)}
            style={{ transitionDelay: `${open ? i * 45 : 0}ms` }}
            className={cn(
              "font-display text-2xl font-semibold tracking-tight transition-all duration-500",
              active === l.id ? "text-cyan-300" : "text-slate-300",
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            <span className="mr-2 font-mono text-xs text-cyan-500/70">0{i + 1}</span>
            {l.label}
          </button>
        ))}
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-3 text-sm font-bold text-ink-950"
        >
          Hire me
        </a>
      </div>
    </>
  );
}
