import { useEffect, useRef } from "react";
import { usePointer } from "../hooks/usePortfolio";

/** Constellation particle field rendered on canvas. */
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };

    type P = { x: number; y: number; vx: number; vy: number; r: number };
    let points: P[] = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.round((w * h) / 19000));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.6,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        const near = dm < 170;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + (near ? 0.9 : 0), 0, Math.PI * 2);
        ctx.fillStyle = near ? "rgba(103,232,249,0.85)" : "rgba(148,163,184,0.42)";
        ctx.fill();
      }

      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i];
          const b = points[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 128) {
            const alpha = (1 - d / 128) * 0.3;
            ctx.strokeStyle = `rgba(34,211,238,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full opacity-70" />;
}

/** Full page background: gradient blobs, grid, noise and particles. */
export function Atmosphere() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      <div className="absolute inset-0 grid-bg opacity-60 mask-fade-b" />

      <div className="absolute -left-32 -top-32 h-[36rem] w-[36rem] rounded-full bg-cyan-500/20 blur-[120px] animate-blob" />
      <div
        className="absolute -right-40 top-1/4 h-[32rem] w-[32rem] rounded-full bg-violet-600/20 blur-[130px] animate-blob"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-blue-600/15 blur-[130px] animate-blob"
        style={{ animationDelay: "-12s" }}
      />

      <div className="absolute inset-0">
        <ParticleField />
      </div>

      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,transparent_25%,rgba(4,6,10,0.85)_75%)]" />
    </div>
  );
}

/** Soft cyan spotlight that follows the pointer (desktop only). */
export function Spotlight() {
  const { pos, down } = usePointer();
  return (
    <div
      className="pointer-events-none fixed z-[5] hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-200 md:block"
      style={{
        left: pos.x,
        top: pos.y,
        transform: `translate(-50%,-50%) scale(${down ? 0.82 : 1})`,
        background:
          "radial-gradient(circle, rgba(34,211,238,0.10) 0%, rgba(139,92,246,0.06) 35%, transparent 70%)",
      }}
    />
  );
}
