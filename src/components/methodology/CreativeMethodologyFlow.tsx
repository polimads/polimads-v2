"use client";

import { motion } from "motion/react";

const steps = [
  { name: "Mapeamento", description: "Identificação de formatos e conteúdos." },
  { name: "Análise de desempenho", description: "Avaliação dos indicadores relevantes." },
  { name: "Validação por contexto", description: "Cenário, público, segmento e objetivo." },
  { name: "Direcionamento criativo", description: "Recomendação para a realidade da marca." },
];

export function CreativeMethodologyFlow() {
  return (
    <div className="min-w-0 border-y border-line py-5 lg:py-6">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="relative">
        <span aria-hidden="true" className="pointer-events-none absolute top-[0.65rem] bottom-[1.55rem] left-2.5 w-px bg-line">
          <motion.span
            variants={{ hidden: { scaleY: 0 }, visible: { scaleY: 1 } }}
            transition={{ duration: 0.95, ease: "easeOut" }}
            className="absolute inset-0 origin-top bg-accent motion-reduce:transform-none!"
          />
        </span>
        <ol aria-label="Etapas da metodologia criativa" className="grid gap-5 pl-9 sm:gap-6 lg:gap-8">
          {steps.map(({ name, description }, index) => (
            <li key={name} className="relative min-w-0">
              <span aria-hidden="true" className="absolute top-1 -left-9 z-10 grid size-[1.35rem] place-items-center rounded-full border border-accent/60 bg-background text-[0.55rem] font-semibold text-accent tabular-nums">
                0{index + 1}
              </span>
              <h3 className="font-display text-base font-semibold sm:text-lg">{name}</h3>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ol>
      </motion.div>
      <p className="mt-5 border-t border-line pt-4 text-sm leading-relaxed sm:text-base">
        Não replicamos conteúdos. Aplicamos o conhecimento sobre o que os torna relevantes.
      </p>
    </div>
  );
}
