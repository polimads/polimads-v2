"use client";

import { motion } from "motion/react";
import { useId, useState } from "react";
import { LiveShopMedia } from "./LiveShopMedia";
import { liveShopPillars } from "./liveShopPillars";

const positions = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-1 lg:row-start-2",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-3 lg:row-start-2",
];

export function LiveShopExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const id = useId();
  const active = liveShopPillars[activeIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="min-w-0 motion-reduce:transform-none! motion-reduce:opacity-100!"
    >
      <div
        role="group"
        aria-label="Pilares estratégicos da Live Shop"
        className="relative isolate grid grid-cols-2 items-center gap-2 bg-[radial-gradient(ellipse_at_50%_46%,#40251a_0%,#1d1512_37%,transparent_68%)] px-0 py-3 sm:px-3 lg:grid-cols-[minmax(0,1fr)_min(40%,14.5rem)_minmax(0,1fr)] lg:grid-rows-2 lg:gap-x-5 lg:py-5"
      >
        <div className="col-span-2 mx-auto mb-3 w-full max-w-[14.5rem] lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mb-0">
          <div className="relative aspect-[9/19] rounded-[1.55rem] border border-[#51423a] bg-[#101010] p-1.5 shadow-[0_10px_38px_#0008]">
            <LiveShopMedia />
            <div id={`${id}-screen`} className="px-2.5 pt-2 pb-3">
              <motion.div
                key={active.id}
                initial={{ opacity: 0.55 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.22 }}
                className="motion-reduce:opacity-100!"
              >
                <p className="text-[0.625rem] leading-tight font-semibold tracking-[0.08em] text-accent uppercase">{active.screenLabel}</p>
                <p className="mt-1 text-xs leading-tight font-semibold">{active.screenTitle}</p>
                <p className="mt-1 text-[0.6875rem] leading-snug text-muted">{active.screenDescription}</p>
              </motion.div>
            </div>
          </div>
        </div>

        {liveShopPillars.map(({ id: pillarId, label }, index) => {
          const selected = index === activeIndex;
          const onLeft = index < 2;
          return (
            <button
              key={pillarId}
              type="button"
              aria-pressed={selected}
              aria-controls={`${id}-detail ${id}-screen`}
              onClick={() => setActiveIndex(index)}
              className={`relative flex min-h-11 min-w-0 cursor-pointer items-center gap-2 border px-2.5 text-left text-xs font-medium motion-safe:transition-colors sm:text-sm lg:gap-1.5 lg:px-1.5 xl:gap-2 xl:px-2.5 ${positions[index]} ${selected ? "border-accent/70 bg-[#292019] text-accent" : "border-line bg-[#181818] text-muted hover:border-accent/60 hover:text-foreground"}`}
            >
              <span aria-hidden="true" className="shrink-0 text-[0.625rem] tabular-nums">0{index + 1}</span>
              <span className="min-w-0 wrap-anywhere">{label}</span>
              <span aria-hidden="true" className={`pointer-events-none absolute top-1/2 hidden h-px w-5 bg-[#5d473b] lg:block ${onLeft ? "left-full" : "right-full"}`}>
                <motion.span
                  initial={false}
                  animate={{ scaleX: selected ? 1 : 0, opacity: selected ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className={`absolute inset-0 bg-accent motion-reduce:transform-none! ${selected ? "motion-reduce:opacity-100!" : "motion-reduce:opacity-0!"} ${onLeft ? "origin-left" : "origin-right"}`}
                />
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-1 text-center text-xs text-muted">Experiência demonstrativa.</p>
      <div id={`${id}-detail`} role="status" aria-atomic="true" className="mt-4 border-t border-line pt-4 lg:min-h-40">
        <motion.div
          key={active.id}
          initial={{ opacity: 0.55 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.24 }}
          className="motion-reduce:opacity-100!"
        >
          <h3 className="font-display text-lg leading-snug font-semibold sm:text-xl">{active.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{active.description}</p>
          <p className="mt-2.5 border-l-2 border-accent pl-3 text-sm leading-relaxed">{active.impact}</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
