"use client";

import { motion } from "motion/react";

const pillars = [
  { name: "Faturamento", description: "Concentrar oportunidades de venda em uma ação comercial planejada." },
  { name: "Giro de estoque", description: "Direcionar a atenção para produtos estrategicamente selecionados." },
  { name: "Rentabilidade", description: "Estruturar ofertas considerando a margem e os objetivos do negócio." },
] as const;

const accentPaths = [
  "M15 49 35 39 48 41 73 21 95 17m-11-6 11 6-7 10",
  "M12 52a42 42 0 0 1 61-32m-2-10 3 10-12 3m46 0a42 42 0 0 1-62 31m2 10-3-10 12-3",
  "M13 43h94m-14-8 14 8-14 8",
] as const;

function ImpactGraphic({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 120 75" aria-hidden="true" className="h-[4.25rem] w-[6.75rem] shrink-0">
      <g fill="#28201b" stroke="#775745" strokeWidth="1.3">
        {index === 0 && <path d="M9 63h102M21 63V52h15v11M43 63V47h15v16M65 63V36h15v27M87 63V29h15v34" />}
        {index === 1 && <>
          <path d="m44 24 15-8 16 8v24l-16 9-15-9zM44 24l15 9 16-9M59 33v24" />
          <path d="m83 31 9-5 9 5v14l-9 5-9-5zM83 31l9 5 9-5M92 36v14" />
          <path d="m23 31 9-5 9 5v14l-9 5-9-5zM23 31l9 5 9-5M32 36v14" />
        </>}
        {index === 2 && <>
          <path d="M13 19h94v15H13zM13 53h64v12H13z" />
          <path fill="#73472f" stroke="#d28259" d="M77 53h30v12H77z" />
          <path fill="none" d="M13 18v47m94-47v47m-30-32v19" strokeDasharray="2 4" />
        </>}
      </g>
      <motion.path
        d={accentPaths[index]}
        fill="none"
        stroke="#ff6518"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
        transition={{ duration: 0.75, delay: index * 0.09, ease: "easeOut" }}
        className="motion-reduce:[stroke-dasharray:none]!"
      />
    </svg>
  );
}

export function LiveCommercialImpact() {
  return (
    <div className="border-y border-line py-5 sm:py-6">
      <h3 className="font-display text-xl font-semibold sm:text-2xl">Uma boa live vai além do faturamento.</h3>
      <motion.ul
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-4 grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0"
      >
        {pillars.map(({ name, description }, index) => (
          <li key={name} className="flex items-center gap-3 py-3 first:pt-0 md:flex-col md:items-start md:gap-1 md:px-5 md:py-0 md:first:pl-0 md:last:pr-0 lg:flex-row lg:items-center lg:gap-3">
            <ImpactGraphic index={index} />
            <div>
              <h4 className="text-sm font-semibold text-foreground">{name}</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
            </div>
          </li>
        ))}
      </motion.ul>
      <p className="mt-4 text-sm leading-relaxed text-foreground">
        Vender mais durante a live é importante. Construir uma ação comercial financeiramente inteligente é o diferencial.
      </p>
    </div>
  );
}
