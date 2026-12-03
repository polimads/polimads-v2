"use client";

import { ChartNoAxesCombined, Pause, Play, ShoppingBag, Video } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const pillars = [
  { label: "Especialização em tráfego", Icon: ChartNoAxesCombined },
  { label: "Especialização em e-commerce", Icon: ShoppingBag },
  { label: "Especialização em conteúdo", Icon: Video },
];

export function Pillars() {
  const track = useRef<HTMLUListElement>(null);
  const [mobile, setMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const viewport = window.matchMedia("(max-width: 639px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateViewport = () => setMobile(viewport.matches);
    const updateMotion = () => setReducedMotion(motion.matches);
    updateViewport();
    updateMotion();
    viewport.addEventListener("change", updateViewport);
    motion.addEventListener("change", updateMotion);
    return () => {
      viewport.removeEventListener("change", updateViewport);
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (!mobile || reducedMotion || paused) return;
    const timer = window.setInterval(() => {
      const next = (activeIndex + 1) % pillars.length;
      const behavior: ScrollBehavior = reducedMotion ? "instant" : "smooth";
      track.current?.scrollTo({ left: next * (track.current.clientWidth || 1), behavior });
      setActiveIndex(next);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [activeIndex, mobile, paused, reducedMotion]);

  const pauseForInteraction = () => {
    if (mobile && !reducedMotion) setPaused(true);
  };

  const onScroll = () => {
    if (!track.current) return;
    setActiveIndex(Math.round(track.current.scrollLeft / (track.current.clientWidth || 1)) % pillars.length);
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] bg-white text-[#101010]">
      <ul className="hidden border-t border-[#dedede] sm:grid sm:grid-cols-3" aria-label="Especializações">
        {pillars.map(({ label, Icon }, index) => (
          <li key={label} className={`flex min-h-[76px] items-center justify-center gap-3 px-4 py-4 ${index > 0 ? "border-l border-[#e6e6e6]" : ""}`}>
            <Icon size={19} strokeWidth={1.7} className="shrink-0 text-[#FF6518]" aria-hidden="true" />
            <span className="text-sm font-semibold sm:text-[0.94rem]">{label}</span>
          </li>
        ))}
      </ul>
      <div className="relative border-t border-[#dedede] sm:hidden">
        <ul
          ref={track}
          aria-label="Especializações"
          aria-live="off"
          onPointerDown={pauseForInteraction}
          onTouchStart={pauseForInteraction}
          onWheel={pauseForInteraction}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") pauseForInteraction();
          }}
          onScroll={onScroll}
          tabIndex={0}
          className="flex h-[76px] snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {pillars.map(({ label, Icon }) => (
            <li key={label} className="flex h-full min-w-full snap-center items-center justify-center gap-3 px-12">
              <Icon size={19} strokeWidth={1.7} className="shrink-0 text-[#FF6518]" aria-hidden="true" />
              <span className="text-center text-sm font-semibold">{label}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label={paused ? "Retomar avanço automático das especializações" : "Pausar avanço automático das especializações"}
          aria-pressed={paused}
          onClick={() => setPaused((current) => !current)}
          className="absolute top-1/2 right-2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#101010] outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6518]"
        >
          <span className="sr-only">Especialização {activeIndex + 1} de {pillars.length}</span>
          {paused ? <Play size={15} fill="currentColor" aria-hidden="true" /> : <Pause size={15} fill="currentColor" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
