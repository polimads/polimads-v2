"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { journeyStages } from "./journeyStages";
import { StoreJourneyFallback } from "./StoreJourneyFallback";

const StoreJourneyScene = dynamic(() => import("./StoreJourneyScene"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function StoreJourney() {
  const id = useId();
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [sceneStatus, setSceneStatus] = useState<"waiting" | "ready" | "unavailable">("waiting");
  const sceneReady = sceneStatus === "ready";
  const sceneFailed = sceneStatus === "unavailable";
  const markReady = useCallback(() => setSceneStatus("ready"), []);
  const markUnavailable = useCallback(() => setSceneStatus("unavailable"), []);
  const viewport = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const narrow = window.matchMedia("(max-width: 767px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreferences = () => {
      setMobile(narrow.matches);
      setReducedMotion(motion.matches);
    };

    let intersecting = false;
    const syncVisibility = () => setVisible(intersecting && !document.hidden);
    const proximity = new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: "300px" });
    const visibility = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      syncVisibility();
    });

    syncPreferences();
    narrow.addEventListener("change", syncPreferences);
    motion.addEventListener("change", syncPreferences);
    document.addEventListener("visibilitychange", syncVisibility);
    proximity.observe(element);
    visibility.observe(element);

    return () => {
      narrow.removeEventListener("change", syncPreferences);
      motion.removeEventListener("change", syncPreferences);
      document.removeEventListener("visibilitychange", syncVisibility);
      proximity.disconnect();
      visibility.disconnect();
    };
  }, []);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = journeyStages.length;
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % count; break;
      case "ArrowLeft": next = (index + count - 1) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <figure aria-label="Ilustração de uma loja de moda com cinco etapas da jornada de compra">
        <div ref={viewport} className="relative isolate h-[clamp(14rem,68vw,24rem)] overflow-hidden border border-line bg-[#121212] md:h-[clamp(18rem,32vw,28rem)]">
          {(!sceneReady || sceneFailed) && <StoreJourneyFallback active={active} onSelect={setActive} />}
          {near && !sceneFailed && (
            <div className={`absolute inset-0 ${sceneReady ? "" : "pointer-events-none opacity-0"}`} aria-hidden="true">
              <SceneBoundary>
                <StoreJourneyScene
                  active={active}
                  mobile={mobile}
                  animate={visible && !reducedMotion}
                  onSelect={setActive}
                  onReady={markReady}
                  onUnavailable={markUnavailable}
                />
              </SceneBoundary>
            </div>
          )}
        </div>
        <figcaption className="mt-2 text-xs leading-relaxed text-muted">Fluxo de pessoas ilustrativo.</figcaption>
      </figure>
      <div role="tablist" aria-label="Etapas da jornada de compra" className="mt-3 grid grid-cols-[0.95fr_1.22fr_0.94fr_1fr_1fr] border-b border-line md:grid-cols-5">
        {journeyStages.map(({ id: stage, label }, index) => (
          <button
            key={stage}
            ref={(element) => { tabs.current[index] = element; }}
            type="button"
            role="tab"
            id={`${id}-tab-${stage}`}
            aria-controls={`${id}-panel-${stage}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => handleKey(event, index)}
            className={`min-h-12 min-w-0 cursor-pointer border-b-2 px-0.5 text-[clamp(0.65rem,2.8vw,0.875rem)] font-medium wrap-anywhere motion-safe:transition-colors ${active === index ? "border-accent text-accent" : "border-transparent text-muted hover:text-foreground"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {journeyStages.map(({ id: stage, title, description, impact }, index) => (
        <div
          key={stage}
          id={`${id}-panel-${stage}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${stage}`}
          tabIndex={0}
          hidden={active !== index}
          className="grid gap-4 border-b border-line py-5 sm:py-6 lg:min-h-30 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-8"
        >
          <div>
            <h3 className="font-display text-xl leading-snug font-semibold sm:text-2xl">{title}</h3>
            <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-muted">{description}</p>
          </div>
          <div className="border-l-2 border-accent pl-3">
            <p className="text-[0.6875rem] font-medium tracking-[0.15em] text-accent uppercase">Impacto no negócio</p>
            <p className="mt-1 text-sm leading-relaxed">{impact}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
