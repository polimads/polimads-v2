"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { solutionsEcosystemId } from "@/config/navigation";
import { CommercialCTA } from "@/components/ui/CommercialCTA";
import { SolutionArtwork } from "./SolutionArtwork";
import { SolutionConnections } from "./SolutionConnections";
import { solutionModules } from "./solutionModules";

const positions = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-5 lg:row-start-1",
  "lg:col-start-2 lg:row-start-2",
  "sm:col-start-2 lg:col-start-4 lg:row-start-2",
];

export function SolutionsEcosystem() {
  const host = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);

  return (
    <section id={solutionsEcosystemId} tabIndex={-1} aria-labelledby="solutions-ecosystem-title" className="scroll-mt-16 border-t border-line bg-background">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-14 pb-12 sm:px-10 sm:pt-18 lg:px-14 lg:pt-22 lg:pb-16 xl:px-20">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.19em] text-accent uppercase">O que entregamos</p>
          <h2 id="solutions-ecosystem-title" className="mt-4 text-balance font-display text-[clamp(1.9rem,4.2vw,4.2rem)] leading-[1.06] font-semibold tracking-[-0.045em] text-[#f3f0ed]">
            Cinco soluções. Uma estratégia.
            <span className="mt-1.5 block font-serif leading-[1.02] font-normal tracking-[-0.03em] text-accent italic">O sucesso da sua marca.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[53ch] text-balance leading-relaxed text-muted sm:text-[1.0625rem]">
            Conectamos diferentes competências para desenvolver uma operação digital mais eficiente, estruturada e rentável.
          </p>
        </div>
        <div ref={host} className="relative mt-8 pl-5 sm:mt-10 sm:pl-0 lg:mt-12">
          <SolutionConnections host={host} active={focused ?? hovered} />
          <ol className="grid gap-x-5 gap-y-7 sm:grid-cols-4 sm:gap-y-11 lg:grid-cols-6 lg:gap-x-6 lg:gap-y-12">
            {solutionModules.map(({ title, href, features, benefit }, index) => (
              <li key={href} data-solution-node className={`relative min-w-0 sm:col-span-2 ${positions[index]}`}>
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.16 }}
                  transition={{ duration: 0.48, delay: (index % 3) * 0.06 }}
                  className="h-full motion-reduce:transform-none! motion-reduce:opacity-100!"
                >
                  <article
                    onMouseEnter={() => setHovered(index)}
                    onMouseLeave={() => setHovered(null)}
                    className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[3px] border border-[#35302d] bg-[linear-gradient(158deg,#1c1b1a_0%,#171717_55%,#131313_100%)] px-4 py-4 transition-colors hover:border-[#80503a] focus-within:border-[#80503a] motion-safe:transition-[transform,border-color] motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:focus-within:-translate-y-0.5 sm:px-5 sm:py-5"
                  >
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-22 bg-[radial-gradient(ellipse_at_85%_-30%,#ff65182e,transparent_65%)] opacity-45 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100" />
                    <span aria-hidden="true" className="absolute top-0 right-4 h-px w-11 bg-[linear-gradient(90deg,transparent,#ffab8066,transparent)]" />
                    <div className="relative flex items-start justify-between">
                      <span aria-hidden="true" className="pt-1 font-serif text-xl font-normal tracking-wide text-[#ffab80] italic">0{index + 1}</span>
                      <SolutionArtwork index={index} />
                    </div>
                    <h3 className="mt-1 min-h-[2.75rem] font-display text-lg leading-tight font-semibold text-[#f3f0ed] xl:text-xl">{title}</h3>
                    <ul className="mt-2 divide-y divide-[#35302d]/75 border-y border-[#35302d]/75 text-sm leading-snug text-muted">
                      {features.map((feature) => <li key={feature} className="py-2">{feature}</li>)}
                    </ul>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#f3f0ed]">{benefit}</p>
                    <Link href={href} prefetch={false}
                      aria-label={`Explorar solução: ${title}`}
                      onFocus={() => setFocused(index)}
                      onBlur={() => setFocused(null)}
                      className="mt-3 inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-accent hover:text-[#ffab80]"
                    >
                      Explorar solução <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </article>
                </motion.div>
              </li>
            ))}
          </ol>
          <div className="relative mt-9 text-center sm:mt-12" data-convergence>
            <div aria-hidden="true" className="mx-auto h-px w-[min(90%,22rem)] bg-[linear-gradient(90deg,transparent,#ff6518a0,transparent)]" />
            <div className="bg-[radial-gradient(ellipse_at_50%_0%,#ff651814,transparent_60%)] px-2 pt-4 pb-2">
              <p className="text-[0.6875rem] font-medium tracking-[0.18em] text-accent uppercase">Um objetivo em comum</p>
              <p className="mt-2 text-balance font-display text-[clamp(1.45rem,3.1vw,2.65rem)] leading-tight font-semibold tracking-tight text-[#f3f0ed]">
                Crescimento com rentabilidade.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8 flex justify-center sm:mt-10">
          <CommercialCTA>Conheça nossa estrutura sem compromisso</CommercialCTA>
        </div>
      </div>
    </section>
  );
}
