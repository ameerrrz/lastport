import { useState } from "react";
import { profile } from "../data/portfolio";
import { GradientButton, Reveal, SectionHeading } from "./ui";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: "✉",
    hint: "Best way to reach me",
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    icon: "☎",
    hint: "Mon – Sat, 9am – 8pm IST",
  },
  {
    label: "LinkedIn",
    value: "/in/ameer-muhammed",
    href: profile.linkedin,
    icon: "in",
    hint: "Let's connect professionally",
  },
  {
    label: "Location",
    value: profile.location,
    href: "https://maps.google.com/?q=Karaikal,Puducherry,India",
    icon: "◎",
    hint: "Open to relocate / remote",
  },
];

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
        {label}
      </span>
      <input
        {...props}
        className="w-full rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition-all placeholder:text-slate-600 focus:border-cyan-400/60 focus:bg-ink-950 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.12)]"
      />
    </label>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}%0D%0AEmail: ${form.email}%0D%0A%0D%0A${form.message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject || `Portfolio enquiry from ${form.name}`,
    )}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="06 — Contact"
          title={
            <>
              Let's build something <span className="text-gradient-cyan">together</span>
            </>
          }
          subtitle="I'm actively looking for software developer roles and internships. Drop me a message — I reply fast."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="space-y-4">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/35 hover:bg-cyan-400/[0.04]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/15 to-violet-500/15 font-mono text-base text-cyan-300 transition-transform duration-300 group-hover:scale-110">
                  {c.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    {c.label}
                  </span>
                  <span className="block truncate text-[14px] font-medium text-slate-100">
                    {c.value}
                  </span>
                  <span className="block truncate text-[11px] text-slate-500">{c.hint}</span>
                </span>
                <span className="text-slate-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-cyan-300">
                  ↗
                </span>
              </a>
            ))}

            <div className="glass rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
                  Currently available
                </p>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-slate-400">
                Graduating in 2026 and open to internships, junior developer roles and freelance
                collaborations in software, cloud and networking.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={submit}
              className="glass relative overflow-hidden rounded-2xl p-6 sm:p-8"
            >
              <div className="absolute -left-20 -bottom-20 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />
              <div className="relative space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Your name"
                    required
                    placeholder="Jane Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <Field
                    label="Email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <Field
                  label="Subject"
                  placeholder="Internship opportunity"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
                <label className="block">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    Message
                  </span>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about the role or project..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full resize-none rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition-all placeholder:text-slate-600 focus:border-cyan-400/60 focus:bg-ink-950 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.12)]"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-4">
                  <GradientButton type="submit">
                    Send message
                    <span className="transition-transform group-hover:translate-x-1">➤</span>
                  </GradientButton>
                  {sent && (
                    <span className="font-mono text-[11.5px] text-emerald-300">
                      ✓ Opening your mail app…
                    </span>
                  )}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
