"use client";

import { motion } from "motion/react";

const pillars = [
  "Especialização em moda",
  "Inteligência comercial",
  "Foco em rentabilidade",
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Pillars() {
  return (
    <motion.ul
      className="grid border-t border-line sm:grid-cols-3"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.06, delayChildren: 0.32 },
        },
      }}
    >
      {pillars.map((pillar) => (
        <motion.li
          key={pillar}
          variants={{
            hidden: { opacity: 0, y: 8 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.55, ease },
            },
          }}
          className="flex items-center gap-3 border-line px-6 py-4 sm:px-10 lg:px-14 xl:px-20 sm:[&:not(:first-child)]:border-l [&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-t-0"
        >
          <span className="h-px w-5 shrink-0 bg-accent" aria-hidden />
          <span className="text-sm text-muted">{pillar}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}
