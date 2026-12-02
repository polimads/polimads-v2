"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { CreativeFormatMedia } from "./CreativeFormatMedia";
import { creativeFormats, objectives } from "./creativeFormats";

const filters = ["Todos", ...objectives] as const;
type Filter = (typeof filters)[number];

export function CreativeIntelligenceLibrary() {
  const id = useId();
  const track = useRef<HTMLUListElement>(null);
  const [filter, setFilter] = useState<Filter>("Todos");
  const [selectedId, setSelectedId] = useState(creativeFormats[0].id);
  const [edges, setEdges] = useState({ previous: false, next: false });
  const formats = filter === "Todos" ? creativeFormats : creativeFormats.filter((format) => format.objective === filter);
  const selected = formats.find((format) => format.id === selectedId) ?? formats[0];

  const updateEdges = useCallback(() => {
    const list = track.current;
    if (!list) return;
    const previous = list.scrollLeft > 1;
    const next = list.scrollWidth - list.clientWidth - list.scrollLeft > 1;
    setEdges((current) => current.previous === previous && current.next === next ? current : { previous, next });
  }, []);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const resize = new ResizeObserver(updateEdges);
    resize.observe(list);
    return () => resize.disconnect();
  }, [updateEdges]);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const current = list.querySelector('[aria-pressed="true"]')?.parentElement;
    const frame = requestAnimationFrame(() => {
      if (current) {
        const offset = current.getBoundingClientRect().left - list.getBoundingClientRect().left;
        list.scrollTo({ left: list.scrollLeft + offset, behavior: "instant" });
      }
      updateEdges();
    });
    return () => cancelAnimationFrame(frame);
  }, [filter, updateEdges]);

  function applyFilter(next: Filter) {
    setFilter(next);
    setSelectedId((current) => {
      const compatible = next === "Todos" ? creativeFormats : creativeFormats.filter((format) => format.objective === next);
      return compatible.find((format) => format.id === current)?.id ?? compatible[0].id;
    });
  }

  function move(direction: number) {
    const list = track.current;
    if (!list) return;
    const [first, second] = Array.from(list.children);
    if (!first || !second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    list.scrollBy({
      left: direction * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section aria-labelledby={`${id}-title`} className="min-w-0 border border-line bg-[#181818] p-3.5 sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-2">
        <div>
          <h3 id={`${id}-title`} className="font-display text-lg leading-snug font-semibold sm:text-xl">
            Polimads Creative Intelligence
          </h3>
          <p className="mt-0.5 text-sm text-muted">Biblioteca de inteligência criativa</p>
        </div>
        <div role="group" aria-label="Navegar pelos formatos" className="flex gap-1.5">
          {([[-1, ChevronLeft, "Formatos anteriores", edges.previous], [1, ChevronRight, "Próximos formatos", edges.next]] as const).map(([direction, Icon, label, enabled]) => (
            <button
              key={direction}
              type="button"
              aria-label={label}
              aria-controls={`${id}-formats`}
              disabled={!enabled}
              onClick={() => move(direction)}
              className="grid size-11 cursor-pointer place-items-center border border-line text-foreground hover:border-accent hover:text-accent disabled:cursor-default disabled:text-muted/40 disabled:hover:border-line"
            >
              <Icon size={18} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <div role="group" aria-label="Filtrar pelo objetivo comercial" className="mt-3 grid grid-cols-[0.72fr_1fr_1.12fr_1fr] border-b border-line sm:flex sm:gap-4">
        {filters.map((value) => (
          <button
            type="button"
            key={value}
            aria-pressed={filter === value}
            onClick={() => applyFilter(value)}
            className={`min-h-11 cursor-pointer border-b-2 px-0.5 text-[clamp(0.65rem,2.9vw,0.875rem)] font-medium sm:px-2 ${filter === value ? "border-accent text-accent" : "border-transparent text-muted hover:text-foreground"}`}
          >
            {value}
          </button>
        ))}
      </div>

      <ul
        id={`${id}-formats`}
        ref={track}
        aria-label="Formatos demonstrativos"
        onScroll={updateEdges}
        className="mt-3.5 grid snap-x snap-mandatory auto-cols-[calc((100%_-_0.75rem)/2)] grid-flow-col gap-3 overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:thin] md:auto-cols-[calc((100%_-_2.25rem)/4)]"
      >
        {formats.map((format) => (
          <li key={format.id} className="min-w-0 snap-start">
            <button
              type="button"
              aria-pressed={selected.id === format.id}
              aria-controls={`${id}-details`}
              onClick={() => setSelectedId(format.id)}
              className={`block h-full w-full cursor-pointer overflow-hidden border text-left motion-safe:transition-colors focus-visible:outline-offset-[-3px] ${selected.id === format.id ? "border-accent" : "border-line hover:border-muted"}`}
            >
              <CreativeFormatMedia format={format} selected={selected.id === format.id} />
              <span className="block px-2 py-2.5 text-xs leading-snug font-medium sm:text-sm">{format.name}</span>
            </button>
          </li>
        ))}
      </ul>

      <div id={`${id}-details`} aria-live="polite" aria-atomic="true" className="mt-3 border-t border-line pt-3">
        <motion.div
          key={selected.id}
          initial={{ opacity: 0.55 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.22 }}
          className="motion-reduce:opacity-100!"
        >
          <h4 className="font-display text-lg font-semibold">{selected.name}</h4>
          <p className="mt-1 text-sm leading-relaxed text-muted">{selected.description}</p>
          <dl className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
            <div><dt className="inline">Categoria</dt> <dd className="ml-1 inline text-foreground">{selected.category}</dd></div>
            <div><dt className="inline">Objetivo comercial</dt> <dd className="ml-1 inline text-foreground">{selected.objective}</dd></div>
          </dl>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
            <p className="font-medium text-accent">Indicadores para análise</p>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 text-muted">
              {selected.indicators.map((indicator) => <li key={indicator}>{indicator}</li>)}
            </ul>
          </div>
        </motion.div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Demonstração conceitual da metodologia. Formatos e indicadores exemplificativos, sem exposição de resultados proprietários.
      </p>
    </section>
  );
}
