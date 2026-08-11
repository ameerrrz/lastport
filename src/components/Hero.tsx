import { profile, tools } from "../data/portfolio";
import { useTypewriter } from "../hooks/usePortfolio";
import { GradientButton } from "./ui";

const codeLines: { t: string; c: string }[] = [
  { t: "const", c: "text-violet-400" },
  { t: " dev ", c: "text-cyan-300" },
  { t: "= {", c: "text-slate-500" },
];

function Terminal() {
  return (
    <div className="relative w-full max-w-md">
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-cyan-500/25 via-transparent to-violet-500/25 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900/85 shadow-2xl backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.03] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-[11px] text-slate-500">ameer@portfolio: ~/dev</span>
        </div>

        <div className="relative space-y-1.5 p-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
          <div
            className="pointer-events-none absolute inset-x-0 h-16 animate-scanline bg-gradient-to-b from-transparent via-cyan-400/[0.06] to-transparent"
            aria-hidden
          />
          <p>
            {codeLines.map((l, i) => (
              <span key={i} className={l.c}>
                {l.t}
              </span>
            ))}
          </p>
          <p className="pl-4">
            <span className="text-sky-300">name</span>
            <span className="text-slate-500">: </span>
            <span className="text-emerald-300">"Ameer Muhammed"</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-4">
            <span className="text-sky-300">degree</span>
            <span className="text-slate-500">: </span>
            <span className="text-emerald-300">"BCA · Annamalai University"</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-4">
            <span className="text-sky-300">stack</span>
            <span className="text-slate-500">: [</span>
            <span className="text-amber-300">"Java"</span>
            <span className="text-slate-500">, </span>
            <span className="text-amber-300">"Python"</span>
            <span className="text-slate-500">, </span>
            <span className="text-amber-300">"MySQL"</span>
            <span className="text-slate-500">],</span>
          </p>
          <p className="pl-4">
            <span className="text-sky-300">focus</span>
            <span className="text-slate-500">: </span>
            <span className="text-emerald-300">"IoT · Cloud · Networking"</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-4">
            <span className="text-sky-300">openToWork</span>
            <span className="text-slate-500">: </span>
            <span className="text-violet-400">true</span>
          </p>
          <p className="text-slate-500">{"};"}</p>
          <p className="pt-2">
            <span className="text-cyan-400">➜</span>{" "}
            <span className="text-slate-400">npm run build-future</span>
            <span className="ml-1 inline-block h-4 w-2 translate-y-[2px] animate-pulse bg-cyan-400" />
          </p>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const typed = useTypewriter(profile.roles);
  const assetBase = import.meta.env.BASE_URL;

  return (
    <section id="home" className="relative flex min-h-screen items-center px-5 pt-28 pb-16 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
              Available for internships & roles
            </span>
          </div>

          <p className="mb-3 font-mono text-sm tracking-[0.25em] text-cyan-300">HELLO, I'M</p>
          

    

          <h1 className="font-display text-[3.1rem] font-bold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[5.2rem]">
            <span className="block">{profile.first}</span>
            <span className="block text-gradient">{profile.last}</span>
          </h1>

          <div className="mt-5 flex h-8 items-center font-mono text-base text-slate-300 sm:text-lg">
            <span className="mr-2 text-violet-400">&lt;/&gt;</span>
            <span className="text-cyan-200">{typed}</span>
            <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-cyan-400" />
          </div>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {profile.tagline} Certified in <span className="text-slate-200">Java DSA</span>,{" "}
            <span className="text-slate-200">Python Data Science</span> and{" "}
            <span className="text-slate-200">Oracle Cloud AI</span> — with real enterprise
            networking experience.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">

            <GradientButton
              onClick={() => {
                const el = document.getElementById("projects");
                if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" });
              }}
            >
              View my work
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </GradientButton>
            <GradientButton variant="ghost" href={`mailto:${profile.email}`}>
              ✉ Get in touch
            </GradientButton>
            <a
  href={`${assetBase}${profile.resume}`}
  download={profile.resumeDownloadName}
  className="inline-flex items-center rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-white hover:bg-cyan-600 transition"
>
  📄 Download Resume
</a>
            <a
              href={`${assetBase}${profile.photo}`}
              download={profile.photoDownloadName}
              className="inline-flex items-center rounded-xl border border-cyan-400/40 px-5 py-3 font-semibold text-cyan-100 transition hover:border-cyan-300 hover:bg-cyan-400/10"
            >
              Download Photo
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21H17.6v-5.5c0-1.31-.03-3-1.9-3-1.9 0-2.2 1.42-2.2 2.9V21H9z" />
              </svg>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11.5px] text-slate-500">
            <span>📍 {profile.location}</span>
            <span>📞 {profile.phone}</span>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="animate-float-slow">
            <Terminal />
          </div>
        </div>
      </div>

      {/* Tech marquee */}
      <div className="absolute inset-x-0 bottom-0 border-y border-white/[0.06] bg-ink-900/40 py-3 backdrop-blur-sm">
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee gap-8 pr-8">
            {[...tools, ...tools].map((t, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.25em] text-slate-500"
              >
                {t} <span className="ml-8 text-cyan-500/60">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
