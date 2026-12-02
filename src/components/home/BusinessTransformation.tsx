"use client";

import { motion } from "motion/react";

const differences = [
  {
    title: "Investimento com propósito",
    description: "Cada investimento possui uma finalidade comercial. Identificamos oportunidades e direcionamos recursos com base em desempenho.",
    drawing: <><circle cx="23" cy="25" r="12" /><circle cx="23" cy="25" r="6" /><path d="m23 25 15-15m-7 0h7v7M10 25H6m17 16v-4" /></>,
  },
  {
    title: "Clareza sobre os resultados",
    description: "Conectamos os indicadores de anúncios, vendas e operação para entender o que realmente contribui para o faturamento.",
    drawing: <><path d="M5 24c5-7 11-11 19-11s14 4 19 11c-5 7-11 11-19 11S10 31 5 24Z" /><circle cx="24" cy="24" r="5" /><path d="M24 8V5m0 38v-3M10 12 7 9m31 27 3 3" /></>,
  },
  {
    title: "Inteligência criativa",
    description: "Conteúdos orientados por dados, comportamento do público e objetivos comerciais, respeitando a identidade da sua marca.",
    drawing: <><path d="m24 8 16 8-16 8-16-8Zm-16 16 16 8 16-8M8 32l16 8 16-8m-16-8v16" /><circle cx="24" cy="16" r="2" /></>,
  },
  {
    title: "Um parceiro de negócio",
    description: "Nossa visão vai além dos anúncios. Acompanhamos os desafios comerciais, o faturamento e a rentabilidade da operação.",
    drawing: <><path d="M11 32a9 9 0 0 1 0-16l6-3a9 9 0 0 1 12 4m8-1a9 9 0 0 1 0 16l-6 3a9 9 0 0 1-12-4m-3-3 16-8" /><circle cx="24" cy="24" r="3" /></>,
  },
];

const sectionMotion = { once: true, amount: 0.2 } as const;

export function BusinessTransformation() {
  return (
    <section id="o-que-muda" aria-labelledby="transformation-title" className="scroll-mt-16 bg-[#f0eeea] text-[#141414]">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 sm:py-15 lg:px-14 lg:py-19 xl:px-20">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12 xl:gap-18">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionMotion}
            transition={{ duration: 0.48, ease: "easeOut" }}
            className="[container-type:inline-size] motion-reduce:transform-none! motion-reduce:opacity-100!"
          >
            <p className="text-xs font-semibold tracking-[0.19em] text-[#a34a20] uppercase">A diferença Polimads</p>
            <h2 id="transformation-title" className="mt-5 font-display text-[clamp(1.45rem,9cqw,3.2rem)] leading-[1.1] font-semibold tracking-[-0.04em] whitespace-nowrap">
              <span className="block text-[#686560]">Menos achismo.</span>
              <span className="block font-serif font-normal italic">Mais estratégia.</span>
              <span className="block">Melhores resultados.</span>
            </h2>
            <p className="mt-5 max-w-[31ch] text-base leading-relaxed text-[#686560] sm:text-[1.0625rem]">
              Quando a Polimads entra, o crescimento da sua marca passa a ter direção.
            </p>
          </motion.div>

          <ol className="grid gap-x-8 gap-y-5 min-[560px]:grid-cols-2 lg:gap-x-9 lg:gap-y-6">
            {differences.map(({ title, description, drawing }, index) => (
              <motion.li
                key={title}
                initial="hidden"
                whileInView="visible"
                viewport={sectionMotion}
                variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.42, delay: index * 0.075, ease: "easeOut" }}
                className="group relative min-w-0 pt-3.5 motion-reduce:transform-none! motion-reduce:opacity-100!"
              >
                <motion.span
                  aria-hidden="true"
                  variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
                  transition={{ duration: 0.48, delay: index * 0.075 }}
                  className="absolute inset-x-0 top-0 h-px origin-left bg-[#c8c4be] motion-reduce:transform-none!"
                />
                <div className="flex items-center justify-between gap-4">
                  <span aria-hidden="true" className="font-serif text-2xl leading-none text-[#a9a29a] italic">0{index + 1}</span>
                  <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-9 text-accent motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5">
                    {drawing}
                  </svg>
                </div>
                <h3 className="mt-2 font-display text-lg leading-tight font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#686560] sm:text-base">{description}</p>
              </motion.li>
            ))}
          </ol>
        </div>
        <p className="mt-8 flex items-start gap-3 border-t border-[#c8c4be] pt-5 text-sm font-medium sm:text-base lg:mt-10">
          <span aria-hidden="true" className="mt-0.5 h-4 w-0.5 shrink-0 bg-accent" />
          Não olhamos apenas para campanhas. Olhamos para o seu negócio.
        </p>
      </div>
    </section>
  );
}
