import { useState } from "react";
import { projects } from "../data/portfolio";
import { cn } from "../utils/cn";
import { Chip, Reveal, SectionHeading, TiltCard } from "./ui";

const filters = ["All", "Featured", "Networking", "Data", "Code"];

function matches(tag: string, filter: string, featured?: boolean) {
  if (filter === "All") return true;
  if (filter === "Featured") return !!featured;
  if (filter === "Networking") return tag === "Networking" || tag === "Final Year Project";
  if (filter === "Data") return tag === "Data Science" || tag === "Database";
  if (filter === "Code") return tag === "Algorithms" || tag === "Frontend";
  return true;
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const list = projects.filter((p) => matches(p.tag, filter, p.featured));

  return (
    <section id="projects" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="04 — Projects"
          title={
            <>
              Things I've <span className="text-gradient-cyan">built</span>
            </>
          }
          subtitle="Academic, certification and self-driven work spanning IoT, cloud, networking, data and the web."
        />

        <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-300",
                filter === f
                  ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_24px_-10px_rgba(34,211,238,0.9)]"
                  : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-slate-200",
              )}
            >
              {f}
            </button>
          ))}
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 90}>
              <TiltCard className="glass h-full">
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-60 transition-opacity duration-500 group-hover:opacity-100",
                    p.accent,
                  )}
                />
                <div className="relative flex h-full flex-col p-6">
                  <div className="mb-5 flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-ink-950/60 text-xl text-cyan-300 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                      {p.icon}
                    </span>
                    <div className="text-right">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300/90">
                        {p.tag}
                      </span>
                      <span className="block font-mono text-[10px] text-slate-500">{p.year}</span>
                    </div>
                  </div>

                  {p.featured && (
                    <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-amber-200">
                      ★ Featured
                    </span>
                  )}

                  <h3 className="font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-cyan-200">
                    {p.title}
                  </h3>

                  <p className="mt-2.5 text-[13px] leading-relaxed text-slate-400">{p.summary}</p>

                  <ul className="mt-4 space-y-1.5">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2 text-[12.5px] text-slate-400/90">
                        <span className="text-cyan-400">▹</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {p.stack.map((s) => (
                      <Chip key={s} className="px-2.5 py-0.5 text-[10px]">
                        {s}
                      </Chip>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {list.length === 0 && (
          <p className="py-16 text-center font-mono text-sm text-slate-500">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
