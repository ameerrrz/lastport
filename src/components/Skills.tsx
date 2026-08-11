import { useState } from "react";
import { skillGroups } from "../data/portfolio";
import { useReveal } from "../hooks/usePortfolio";
import { cn } from "../utils/cn";
import { Reveal, SectionHeading } from "./ui";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.3);
  return (
    <div ref={ref}>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-[13px] font-medium text-slate-200">{name}</span>
        <span className="font-mono text-[11px] text-cyan-300/80">{level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className="relative h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-[width] duration-1000 ease-out"
          style={{ width: visible ? `${level}%` : "0%", transitionDelay: `${delay}ms` }}
        >
          <span className="absolute inset-0 bg-white/25 opacity-0 blur-sm" />
        </div>
      </div>
    </div>
  );
}

export function Skills() {
  const [active, setActive] = useState(skillGroups[0].key);
  const group = skillGroups.find((g) => g.key === active)!;

  return (
    <section id="skills" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="02 — Skills"
          title={
            <>
              My technical <span className="text-gradient-cyan">arsenal</span>
            </>
          }
          subtitle="Languages, frameworks and platforms I use to design, build and secure systems."
        />

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <Reveal className="space-y-3">
            {skillGroups.map((g) => (
              <button
                key={g.key}
                onMouseEnter={() => setActive(g.key)}
                onClick={() => setActive(g.key)}
                className={cn(
                  "group flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-300",
                  active === g.key
                    ? "border-cyan-400/40 bg-cyan-400/[0.07] shadow-[0_0_30px_-12px_rgba(34,211,238,0.6)]"
                    : "border-white/[0.07] bg-white/[0.02] hover:border-white/20",
                )}
              >
                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-sm transition-colors",
                    active === g.key
                      ? "bg-gradient-to-br from-cyan-400 to-violet-500 text-ink-950"
                      : "bg-white/[0.05] text-slate-400",
                  )}
                >
                  {g.icon}
                </span>
                <span className="min-w-0">
                  <span
                    className={cn(
                      "block font-display text-[15px] font-semibold transition-colors",
                      active === g.key ? "text-white" : "text-slate-300",
                    )}
                  >
                    {g.title}
                  </span>
                  <span className="block truncate font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                    {g.items.length} skills
                  </span>
                </span>
                <span
                  className={cn(
                    "ml-auto text-cyan-300 transition-all duration-300",
                    active === g.key ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0",
                  )}
                >
                  →
                </span>
              </button>
            ))}
          </Reveal>

          <Reveal delay={120}>
            <div className="glass relative h-full overflow-hidden rounded-2xl p-6 sm:p-8">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />
              <div className="relative">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">{group.title}</h3>
                    <p className="mt-1 text-[13px] text-slate-400">{group.blurb}</p>
                  </div>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                    {group.key}
                  </span>
                </div>

                <div key={group.key} className="grid gap-5 sm:grid-cols-2">
                  {group.items.map((s, i) => (
                    <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 110} />
                  ))}
                </div>

                <div className="mt-8 rounded-xl border border-white/[0.07] bg-ink-950/50 p-4 font-mono text-[11.5px] leading-relaxed text-slate-500">
                  <span className="text-cyan-400">$</span> skills --list{" "}
                  <span className="text-violet-400">{group.key}</span>
                  <br />
                  <span className="text-emerald-400">✓</span>{" "}
                  {group.items.map((i) => i.name).join(" · ")}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
