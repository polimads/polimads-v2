"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

export function AdsReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={`${className ?? ""} motion-reduce:transform-none! motion-reduce:opacity-100!`}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
