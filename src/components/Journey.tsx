import { timeline } from "../data/portfolio";
import { Reveal, SectionHeading } from "./ui";
import { cn } from "../utils/cn";

export function Journey() {
  return (
    <section id="journey" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="03 — Journey"
          title={
            <>
              Experience & <span className="text-gradient-cyan">education</span>
            </>
          }
          subtitle="Where I've studied, what I've built and the real-world exposure that shaped me."
        />

        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/70 via-violet-500/40 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-10">
            {timeline.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <Reveal key={item.title} delay={i * 90}>
                  <div
                    className={cn(
                      "relative pl-14 sm:w-1/2 sm:pl-0",
                      left ? "sm:pr-12" : "sm:ml-auto sm:pl-12",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute left-[11px] top-6 z-10 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-ink-950 sm:top-7",
                        item.kind === "work" ? "bg-cyan-400" : "bg-violet-400",
                        left ? "sm:-right-[9px] sm:left-auto" : "sm:-left-[9px]",
                      )}
                    >
                      <span
                        className={cn(
                          "absolute h-full w-full rounded-full animate-pulse-ring",
                          item.kind === "work" ? "bg-cyan-400" : "bg-violet-400",
                        )}
                      />
                    </span>

                    <div className="group glass relative overflow-hidden rounded-2xl p-6 transition-all duration-400 hover:-translate-y-1 hover:border-cyan-400/30">
                      <div
                        className={cn(
                          "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent",
                          item.kind === "work" ? "via-cyan-400/70" : "via-violet-400/70",
                        )}
                      />
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em]",
                            item.kind === "work"
                              ? "bg-cyan-400/12 text-cyan-300"
                              : "bg-violet-400/12 text-violet-300",
                          )}
                        >
                          {item.kind === "work" ? "Experience" : "Education"}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500">{item.period}</span>
                        {item.meta && (
                          <span className="ml-auto rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                            {item.meta}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-lg font-semibold leading-snug text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13px] text-cyan-200/80">
                        {item.org}
                        {item.place && <span className="text-slate-500"> · {item.place}</span>}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {item.points.map((p) => (
                          <li key={p} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-400">
                            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-cyan-400/70" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
