"use client";

import { motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ConsultingMedia } from "./ConsultingMedia";
import { pillars } from "./consultingContent";

export function ConsultingShowcase() {
  const id = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = pillars.length - 1;
    let next: number;

    switch (event.key) {
      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
      case "ArrowRight": next = index === last ? 0 : index + 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }

    event.preventDefault();
    setActiveIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="min-w-0 border border-line bg-[#181818] p-3.5 sm:p-5">
      <div role="tablist" aria-label="Pilares da consultoria" className="grid grid-cols-4 border-b border-line">
        {pillars.map(({ id: pillar, label }, index) => {
          const selected = activeIndex === index;
          return (
            <button
              key={pillar}
              ref={(element) => { tabs.current[index] = element; }}
              type="button"
              role="tab"
              id={`${id}-tab-${pillar}`}
              aria-controls={`${id}-panel-${pillar}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`min-h-11 min-w-0 cursor-pointer border-b-2 px-0.5 text-[clamp(0.65rem,2.9vw,0.875rem)] font-medium wrap-anywhere motion-safe:transition-colors ${selected ? "border-accent text-accent" : "border-transparent text-muted hover:text-foreground"}`}
            >
              {label}
            </button>
          );
        })}
      </div>
      {pillars.map(({ id: pillar, title, description, benefit }, index) => (
        <div
          key={pillar}
          id={`${id}-panel-${pillar}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${pillar}`}
          tabIndex={0}
          hidden={activeIndex !== index}
        >
          {activeIndex === index && (
            <motion.div
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.24 }}
              className="pt-3.5 motion-reduce:opacity-100! sm:pt-5"
            >
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                <ConsultingMedia pillar={pillar} slot={0} />
                <ConsultingMedia pillar={pillar} slot={1} />
              </div>
              <div className="mt-4 sm:min-h-32">
                <h3 className="font-display text-lg leading-snug font-semibold sm:text-xl">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
                <p className="mt-2.5 border-l-2 border-accent pl-3 text-sm font-medium text-foreground">{benefit}</p>
              </div>
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}
