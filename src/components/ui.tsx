import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { useReveal } from "../hooks/usePortfolio";
import { cn } from "../utils/cn";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={cn("mb-14", align === "center" ? "text-center" : "text-left")}>
      <div
        className={cn(
          "mb-4 flex items-center gap-3",
          align === "center" ? "justify-center" : "justify-start",
        )}
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-400/70" />
        <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-cyan-300">
          {eyebrow}
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-cyan-400/70" />
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

/** Card that tilts in 3D and shows a light-follow glow. */
export function TiltCard({
  children,
  className,
  intensity = 8,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [glow, setGlow] = useState({ x: 50, y: 50, on: false });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setStyle({
      transform: `perspective(900px) rotateX(${(0.5 - py) * intensity}deg) rotateY(${
        (px - 0.5) * intensity
      }deg) translateY(-4px)`,
    });
    setGlow({ x: px * 100, y: py * 100, on: true });
  };

  const reset = () => {
    setStyle({ transform: "perspective(900px) rotateX(0) rotateY(0) translateY(0)" });
    setGlow((g) => ({ ...g, on: false }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ ...style, transition: "transform 350ms cubic-bezier(0.22,1,0.36,1)" }}
      className={cn("group relative overflow-hidden rounded-2xl", className)}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          opacity: glow.on ? 1 : 0,
          background: `radial-gradient(400px circle at ${glow.x}% ${glow.y}%, rgba(34,211,238,0.13), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] tracking-wide text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function GradientButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "solid",
  className,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "solid" | "ghost";
  className?: string;
}) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 active:scale-[0.97]";
  const styles =
    variant === "solid"
      ? "bg-gradient-to-r from-cyan-400 via-cyan-500 to-violet-500 text-ink-950 shadow-[0_8px_30px_-8px_rgba(34,211,238,0.7)] hover:shadow-[0_10px_40px_-6px_rgba(34,211,238,0.9)] animate-gradient"
      : "border border-white/15 bg-white/[0.03] text-slate-200 backdrop-blur hover:border-cyan-400/50 hover:text-cyan-200";

  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === "solid" && (
        <span className="absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-white/40 blur-md transition-none group-hover:animate-shine" />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className={cn(base, styles, className)}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cn(base, styles, className)}>
      {inner}
    </button>
  );
}
