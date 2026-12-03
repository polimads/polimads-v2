"use client";

import { motion } from "motion/react";
import { contactHref } from "@/config/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
};

export function HeroCopy() {
  return (
    <motion.div
      className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:py-6 lg:pr-8 lg:pl-14 xl:pl-20"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.08, delayChildren: 0.04 },
        },
      }}
    >
      <motion.p
        variants={fadeUp}
        className="flex items-start gap-3 text-[0.68rem] font-medium tracking-[0.18em] text-muted uppercase sm:text-xs"
      >
        <span className="mt-[0.55em] h-px w-8 shrink-0 bg-accent" aria-hidden />
        <span>Agência especializada no crescimento digital de marcas</span>
      </motion.p>

      <motion.h1
        id="hero-title"
        variants={fadeUp}
        className="mt-5 max-w-[20ch] text-balance font-display text-[clamp(1.85rem,2.7vw,3rem)] leading-[1.14] font-semibold tracking-[-0.035em] text-foreground"
      >
        Simplificando seu caminho para o{" "}
        <span className="inline-block text-accent">sucesso no digital.</span>
      </motion.h1>

      <motion.p
        variants={fadeUp}
        className="mt-5 max-w-[38rem] text-base leading-relaxed text-muted sm:text-[1.0625rem]"
      >
        Conectamos estratégia, tecnologia e performance para construir negócios
        digitais mais eficientes e rentáveis.
      </motion.p>

      <motion.div variants={fadeUp} className="mt-8">
        <ButtonLink href={contactHref} size="large" className="max-w-full">
          <span className="text-balance">Pronto para dar o START de verdade no digital?</span>
        </ButtonLink>
      </motion.div>
    </motion.div>
  );
}
