"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { contactHref } from "@/config/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Pillars } from "./Pillars";

type Point = { x: number; y: number };
type Particle = {
  target: Point;
  start: Point;
  bornAt: number;
  size: number;
  alpha: number;
  speed: number;
  phase: number;
  drift: number;
};

const OPENING_DURATION = 1800;
const OPENING_KEY = "polimads-home-opening-v1";

function makeBolt(start: Point, end: Point, width: number, depth = 7): Point[] {
  if (depth === 0) return [start, end];
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const distance = Math.hypot(dx, dy);
  const offset = (Math.random() - 0.5) * width;
  const midpoint = {
    x: (start.x + end.x) / 2 - (dy / distance) * offset,
    y: (start.y + end.y) / 2 + (dx / distance) * offset,
  };
  const left = makeBolt(start, midpoint, width * 0.56, depth - 1);
  const right = makeBolt(midpoint, end, width * 0.56, depth - 1);
  return [...left.slice(0, -1), ...right];
}

function makeParticles(width: number, height: number): Particle[] {
  const count = width < 640 ? 34 : 68;
  const center = { x: width / 2, y: height / 2 };
  const protectedWidth = Math.min(width * 0.42, 450);
  const protectedHeight = Math.min(height * 0.32, 195);
  return Array.from({ length: count }, (_, index) => {
    let target = center;
    for (let attempt = 0; attempt < 24; attempt += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.78 + Math.random() * 0.22;
      target = {
        x: center.x + Math.cos(angle) * width * 0.48 * radius,
        y: center.y + Math.sin(angle) * height * 0.47 * radius,
      };
      if (Math.abs(target.x - center.x) > protectedWidth || Math.abs(target.y - center.y) > protectedHeight) break;
    }
    return {
      target,
      start: { x: center.x + (Math.random() - 0.5) * 24, y: height + 12 + Math.random() * 32 },
      bornAt: 670 + Math.random() * 220,
      size: 0.7 + Math.random() * 1.45,
      alpha: 0.18 + Math.random() * 0.42,
      speed: 0.12 + Math.random() * 0.19,
      phase: Math.random() * Math.PI * 2,
      drift: 5 + Math.random() * 13 + index % 3,
    };
  });
}

function trace(ctx: CanvasRenderingContext2D, points: Point[]) {
  if (points.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let index = 1; index < points.length; index += 1) ctx.lineTo(points[index].x, points[index].y);
}

export function Hero() {
  const host = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const startedAt = useRef<number | null>(null);
  const [phase, setPhase] = useState<"waiting" | "playing" | "complete" | "reduced">("waiting");

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isDevelopment = process.env.NODE_ENV === "development";
    let timer: number | undefined;
    if (motionPreference.matches) {
      setPhase("reduced");
      return;
    }

    if (!isDevelopment) {
      try {
        if (window.sessionStorage.getItem(OPENING_KEY) === "done") {
          setPhase("complete");
          return;
        }
      } catch { /* Play the opening when storage is unavailable. */ }
    }

    startedAt.current = performance.now();
    setPhase("playing");
    timer = window.setTimeout(() => {
      if (!isDevelopment) {
        try { window.sessionStorage.setItem(OPENING_KEY, "done"); } catch { /* Storage may be unavailable. */ }
      }
      setPhase("complete");
    }, OPENING_DURATION);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = host.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !section || !context || phase === "waiting") return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let disposed = false;
    let particles: Particle[] = [];
    let mainBolt: Point[] = [];
    let sideBolts: Point[][] = [];
    let branches: Point[][] = [];
    const reduced = phase === "reduced";
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      particles = makeParticles(width, height);
      const centerX = width / 2;
      mainBolt = makeBolt({ x: centerX, y: 0 }, { x: centerX + (Math.random() - 0.5) * width * 0.035, y: height }, width * 0.09, 7);
      sideBolts = [-1, 1].map((side) => makeBolt(
        { x: centerX + side * width * 0.16, y: 0 },
        { x: centerX + side * width * 0.085 + (Math.random() - 0.5) * 22, y: height },
        width * 0.042,
        7,
      ));
      branches = [];
      for (let index = 14; index < mainBolt.length - 8; index += 12) {
        if (Math.random() > 0.48) continue;
        const origin = mainBolt[index];
        const side = Math.random() > 0.5 ? 1 : -1;
        branches.push(makeBolt(origin, {
          x: origin.x + side * (18 + Math.random() * width * 0.08),
          y: Math.min(height, origin.y + height * (0.07 + Math.random() * 0.16)),
        }, width * 0.022, 5));
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !document.hidden && !frame) frame = requestAnimationFrame(draw);
      if (!visible && frame) { cancelAnimationFrame(frame); frame = 0; }
    }, { threshold: 0.01 });
    observer.observe(section);

    const drawBolt = (points: Point[], alpha: number, main: boolean) => {
      if (alpha <= 0) return;
      trace(context, points);
      context.save();
      context.globalAlpha = alpha;
      context.lineCap = "round";
      context.lineJoin = "round";
      context.strokeStyle = "#FF6518";
      context.lineWidth = main ? 16 : 10;
      context.shadowColor = "#FF6518";
      context.shadowBlur = main ? 22 : 13;
      context.stroke();
      context.shadowBlur = 0;
      context.strokeStyle = "#FF6518";
      context.lineWidth = main ? 6 : 3.8;
      context.stroke();
      context.strokeStyle = "#FFB35C";
      context.lineWidth = main ? 2.4 : 1.4;
      context.stroke();
      context.strokeStyle = "#FFFFFF";
      context.lineWidth = main ? 1 : 0.65;
      context.stroke();
      context.restore();
    };

    const draw = (now: number) => {
      if (disposed || !visible || document.hidden) { frame = 0; return; }
      context.clearRect(0, 0, width, height);
      const elapsed = reduced ? OPENING_DURATION : startedAt.current === null ? OPENING_DURATION : now - startedAt.current;
      const opening = !reduced && phase === "playing";
      if (opening && elapsed >= 550 && elapsed < 930) {
        const alpha = elapsed > 790 ? Math.max(0, (930 - elapsed) / 140) : 1;
        drawBolt(mainBolt, alpha, true);
        sideBolts.forEach((bolt) => drawBolt(bolt, alpha * 0.28, false));
        branches.forEach((branch) => drawBolt(branch, alpha * 0.54, false));
      }
      if (opening && elapsed >= 670 && elapsed < 1100) {
        const progress = Math.min(1, (elapsed - 670) / 430);
        const radius = 8 + progress * Math.max(width * 0.34, height * 0.24);
        const glow = context.createRadialGradient(width / 2, height - 4, 0, width / 2, height - 4, radius);
        glow.addColorStop(0, `rgba(255, 190, 105, ${(1 - progress) * 0.22})`);
        glow.addColorStop(0.38, `rgba(255, 101, 24, ${(1 - progress) * 0.14})`);
        glow.addColorStop(1, "rgba(255, 101, 24, 0)");
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);
      }

      const seconds = now / 1000;
      const points = particles.map((particle) => {
        const progress = reduced ? 1 : Math.max(0, Math.min(1, (elapsed - particle.bornAt) / 720));
        const eased = 1 - Math.pow(1 - progress, 3);
        const orbitX = reduced ? 0 : Math.sin(seconds * particle.speed + particle.phase) * particle.drift;
        const orbitY = reduced ? 0 : Math.cos(seconds * particle.speed * 0.73 + particle.phase) * particle.drift * 0.6;
        return {
          x: particle.start.x + (particle.target.x - particle.start.x) * eased + orbitX,
          y: particle.start.y + (particle.target.y - particle.start.y) * eased + orbitY,
          alpha: progress === 0 ? 0 : particle.alpha * Math.min(1, progress * 1.6),
          size: particle.size,
        };
      });
      const centerX = width / 2;
      const centerY = height / 2;
      const safeX = Math.min(width * 0.43, 460);
      const safeY = Math.min(height * 0.34, 205);
      context.save();
      for (let first = 0; first < points.length; first += 1) {
        const a = points[first];
        if (a.alpha <= 0) continue;
        for (let second = first + 1; second < points.length; second += 1) {
          const b = points[second];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distance = Math.hypot(dx, dy);
          if (b.alpha <= 0 || distance > Math.min(145, width * 0.16)) continue;
          const middleX = (a.x + b.x) / 2;
          const middleY = (a.y + b.y) / 2;
          if (Math.abs(middleX - centerX) < safeX && Math.abs(middleY - centerY) < safeY) continue;
          context.globalAlpha = Math.min(a.alpha, b.alpha) * (1 - distance / Math.min(145, width * 0.16)) * 0.3;
          context.strokeStyle = "#FF6518";
          context.lineWidth = 0.65;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }
      points.forEach((point) => {
        if (!point.alpha) return;
        context.globalAlpha = point.alpha;
        context.fillStyle = "#FF6518";
        context.beginPath();
        context.arc(point.x, point.y, point.size, 0, Math.PI * 2);
        context.fill();
      });
      context.restore();
      if (reduced) frame = 0;
      else frame = requestAnimationFrame(draw);
    };

    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduced && !frame) frame = requestAnimationFrame(draw);
    });
    resizeObserver.observe(section);
    const onVisibility = () => {
      if (document.hidden && frame) { cancelAnimationFrame(frame); frame = 0; }
      else if (!document.hidden && visible && !frame) frame = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVisibility);
    frame = requestAnimationFrame(draw);

    return () => {
      disposed = true;
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [phase]);

  const opening = phase === "playing";

  return (
    <section id="sobre" aria-labelledby="hero-title" className="bg-white text-[#101010]">
      <div ref={host} data-home-hero data-opening={opening ? "true" : undefined} className="home-hero-main relative isolate flex min-h-[calc(100svh-8.5rem)] w-full items-center justify-center overflow-hidden bg-white px-6 py-14 sm:px-10 lg:px-14 xl:px-20">
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-0 h-full w-full" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex w-full max-w-[1050px] flex-col items-center text-center">
          <p className="hero-copy-reveal text-[0.64rem] font-medium tracking-[0.2em] text-[#555555] uppercase sm:text-xs" style={{ "--reveal-delay": "0.93s" } as CSSProperties}>
            Agência especializada no crescimento digital de marcas
          </p>
          <h1 id="hero-title" className="hero-copy-reveal mt-5 max-w-[24ch] text-balance font-display text-[clamp(2.2rem,5.4vw,5rem)] leading-[1.03] font-semibold tracking-[-0.045em] text-[#101010]" style={{ "--reveal-delay": "0.98s" } as CSSProperties}>
            <span className="block">Simplificando seu caminho</span>
            <span className="block">para o <span className="text-[#FF6518]">sucesso no digital.</span></span>
          </h1>
          <p className="hero-copy-reveal mt-5 max-w-[46ch] text-pretty text-[0.95rem] leading-relaxed text-[#555555] sm:text-lg" style={{ "--reveal-delay": "1.04s" } as CSSProperties}>
            Conectamos estratégia, tecnologia e performance para construir negócios digitais mais eficientes e rentáveis.
          </p>
          <div className="hero-copy-reveal mt-7 w-full sm:mt-8 sm:w-auto" style={{ "--reveal-delay": "1.24s" } as CSSProperties}>
            <ButtonLink href={contactHref} size="large" className="mx-auto">
              Pronto para dar o START de verdade no digital?
            </ButtonLink>
          </div>
        </div>
      </div>
      <Pillars />
    </section>
  );
}
