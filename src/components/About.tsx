import { profile, softSkills, stats } from "../data/portfolio";
import { useCountUp, useReveal } from "../hooks/usePortfolio";
import { Chip, Reveal, SectionHeading, TiltCard } from "./ui";

function StatCard({
  value,
  suffix,
  label,
  decimals,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  decimals: number;
  delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.4);
  const n = useCountUp(value, visible, 1500, decimals);

  return (
    <div
      ref={ref}
      className={`reveal glass rounded-2xl px-4 py-5 text-center hover:border-cyan-400/30 ${
        visible ? "is-visible" : ""
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <p className="font-display text-2xl font-bold text-gradient-cyan sm:text-3xl">
        {decimals ? n.toFixed(decimals) : Math.round(n)}
        {suffix}
      </p>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
        {label}
      </p>
    </div>
  );
}

function Avatar() {
  return (
    <div className="relative mx-auto h-64 w-64 sm:h-80 sm:w-80">
      <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-cyan-400/30" />
      <div
        className="absolute inset-4 animate-spin-slow rounded-full border border-violet-400/20"
        style={{ animationDirection: "reverse", animationDuration: "30s" }}
      />
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/25 to-violet-500/25 blur-2xl" />

      <div className="absolute inset-8 overflow-hidden rounded-full border border-white/10 bg-gradient-to-br from-ink-800 to-ink-950 shadow-2xl">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="flex h-full w-full items-center justify-center">
          <span className="font-display text-6xl font-bold text-gradient sm:text-7xl">AM</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950 to-transparent p-4 pt-8 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cyan-300">
            Software Developer
          </p>
        </div>
      </div>

      {[
        { label: "Java", cls: "-top-1 left-6 text-amber-300 border-amber-300/30" },
        { label: "Python", cls: "top-10 -right-3 text-sky-300 border-sky-300/30" },
        { label: "Cloud", cls: "bottom-10 -left-6 text-violet-300 border-violet-300/30" },
        { label: "MySQL", cls: "-bottom-1 right-8 text-emerald-300 border-emerald-300/30" },
      ].map((b, i) => (
        <span
          key={b.label}
          className={`absolute rounded-full border bg-ink-900/85 px-3 py-1 font-mono text-[10px] backdrop-blur animate-float ${b.cls}`}
          style={{ animationDelay: `${i * 0.8}s` }}
        >
          {b.label}
        </span>
      ))}
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="01 — About"
          title={
            <>
              Turning <span className="text-gradient-cyan">curiosity</span> into code
            </>
          }
          subtitle="A quick look at who I am, what I study and how I work."
        />

        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <Avatar />
          </Reveal>

          <div>
            <Reveal delay={100}>
              <TiltCard className="glass p-6 sm:p-8" intensity={5}>
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 font-mono text-cyan-300">
                    ✦
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {profile.name}
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300/80">
                      {profile.role}
                    </p>
                  </div>
                </div>

                {profile.about.map((p, i) => (
                  <p key={i} className="mb-4 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                    {p}
                  </p>
                ))}

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    { k: "Location", v: profile.location },
                    { k: "Degree", v: "BCA · 2023–2026" },
                    { k: "Email", v: profile.email },
                    { k: "Phone", v: profile.phone },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                        {row.k}
                      </p>
                      <p className="mt-0.5 truncate text-[13px] text-slate-200">{row.v}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    Soft skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {softSkills.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s, i) => (
                <StatCard key={s.label} {...s} delay={i * 90} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
