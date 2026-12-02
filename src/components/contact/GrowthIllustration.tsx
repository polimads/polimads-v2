"use client";

import { motion } from "motion/react";

const paths = [
  "M-20 308C90 331 94 221 210 232S309 134 371 102",
  "M-20 334C112 353 121 244 227 252S332 155 383 111",
  "M-20 360C130 378 144 268 245 273S350 170 395 120",
  "M-20 386C145 397 163 289 263 293S369 182 409 128",
  "M-20 411C161 419 181 311 282 314S388 198 426 137",
];
const pathColors = ["#FF6518", "#E95412", "#FF8B55", "#E85A1A", "#FF6518"];

export function GrowthIllustration() {
  return (
    <motion.svg
      viewBox="0 0 535 438"
      aria-hidden="true"
      className="mx-auto h-auto max-h-[14rem] w-full lg:max-h-none"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <circle cx="421" cy="111" r="98" fill="none" stroke="#101010" opacity=".19" />
      <circle cx="421" cy="111" r="86" fill="none" stroke="#101010" opacity=".3" />
      {paths.map((d, index) => (
        <motion.path
          key={d} d={d} fill="none" stroke={pathColors[index]} strokeWidth={index === 2 ? 2.8 : 1.4}
          opacity={index === 2 ? 0.8 : 0.42}
          variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1 } }}
          transition={{ duration: 0.95, delay: index * 0.1, ease: "easeOut" }}
          className="motion-reduce:[stroke-dasharray:none]!"
        />
      ))}
      <circle cx="421" cy="111" r="70" fill="#101010" />
      <path d="M393 139l55-55m-40 0h40v40" fill="none" stroke="#ff6518" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
  );
}
