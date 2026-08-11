import { certifications } from "../data/portfolio";
import { Reveal, SectionHeading } from "./ui";

export function Certifications() {
  return (
    <section id="certifications" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="05 — Credentials"
          title={
            <>
              Certified & <span className="text-gradient-cyan">verified</span>
            </>
          }
          subtitle="Industry certifications from Oracle and Infosys Springboard backing up my skills."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 90}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.05] to-white/[0.01] p-6 transition-all duration-400 hover:-translate-y-1.5 hover:border-cyan-400/35 hover:shadow-[0_20px_50px_-25px_rgba(34,211,238,0.7)]">
                <span className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-cyan-400/10 blur-2xl transition-all duration-500 group-hover:bg-cyan-400/25" />

                <div className="relative flex h-full flex-col">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-ink-950/70">
                      <svg viewBox="0 0 24 24" fill="none" className={`h-5 w-5 ${c.accent}`}>
                        <path
                          d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 7.7l5.4-.8z"
                          fill="currentColor"
                          opacity=".9"
                        />
                        <path
                          d="M8 16v6l4-2 4 2v-6"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-wide text-slate-400">
                      {c.date}
                    </span>
                  </div>

                  <h3 className="font-display text-[15px] font-semibold leading-snug text-white transition-colors group-hover:text-cyan-100">
                    {c.title}
                  </h3>

                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <span className="h-px flex-1 bg-gradient-to-r from-cyan-400/40 to-transparent" />
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-slate-500">
                      {c.issuer}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="glass mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 rounded-2xl px-6 py-6 text-center">
            {[
              { k: "6", v: "Certifications earned" },
              { k: "2024–25", v: "Learning streak" },
              { k: "2", v: "Issuing bodies" },
              { k: "100%", v: "Completion rate" },
            ].map((s) => (
              <div key={s.v}>
                <p className="font-display text-xl font-bold text-gradient-cyan">{s.k}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  {s.v}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
