"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

type Path = { d: string; related: number[]; pulse?: boolean };
type Node = { x: number; y: number; left: number; bottom: number; index: number };

const motionQuery = "(prefers-reduced-motion: reduce)";
const reducedMotion = () => window.matchMedia(motionQuery).matches;
const subscribeMotion = (notify: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};

function makePaths(host: HTMLElement): Path[] {
  const bounds = host.getBoundingClientRect();
  const nodes = Array.from(host.querySelectorAll("[data-solution-node]")).map((element, index) => {
    const box = element.getBoundingClientRect();
    return { x: box.left + box.width / 2 - bounds.left, y: box.top - bounds.top, left: box.left - bounds.left, bottom: box.bottom - bounds.top, index };
  });
  const end = host.querySelector("[data-convergence]")?.getBoundingClientRect();
  if (nodes.length < 2 || !end) return [];
  const endX = end.left + end.width / 2 - bounds.left;
  const endY = end.top - bounds.top;

  if (nodes[0].y !== nodes[1].y) {
    const x = 6;
    const start = (nodes[0].y + nodes[0].bottom) / 2;
    return [
      { d: `M${x} ${start}V${endY - 14}Q${x} ${endY - 8} ${x + 8} ${endY - 8}H${endX - 8}Q${endX} ${endY - 8} ${endX} ${endY}`, related: nodes.map(({ index }) => index), pulse: true },
      ...nodes.map((node) => ({ d: `M${x} ${(node.y + node.bottom) / 2}H${node.left}`, related: [node.index] })),
    ];
  }

  const rows: Node[][] = [];
  for (const node of nodes) {
    const row = rows.at(-1);
    if (row && Math.abs(row[0].y - node.y) < 2) row.push(node);
    else rows.push([node]);
  }
  rows.push([{ x: endX, y: endY, left: endX, bottom: endY, index: -1 }]);

  return rows.slice(0, -1).flatMap((row, index) => {
    const next = rows[index + 1];
    const bottom = Math.max(...row.map((node) => node.bottom));
    const mid = (bottom + next[0].y) / 2;
    const xs = [...row, ...next].map(({ x }) => x);
    const related = [...row, ...next].map(({ index }) => index);
    return [
      { d: `M${Math.min(...xs)} ${mid}H${Math.max(...xs)}`, related, pulse: true },
      ...row.map((node) => ({ d: `M${node.x} ${node.bottom}V${mid}`, related: [node.index] })),
      ...next.map((node) => ({ d: `M${node.x} ${mid}V${node.y}`, related: node.index === -1 ? row.map(({ index }) => index) : [node.index] })),
    ];
  }).filter(({ d }) => !/NaN/.test(d));
}

export function SolutionConnections({ host, active }: { host: RefObject<HTMLDivElement | null>; active: number | null }) {
  const [paths, setPaths] = useState<Path[]>([]);
  const [inView, setInView] = useState(false);
  const reduced = useSyncExternalStore(subscribeMotion, reducedMotion, () => true);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const resize = new ResizeObserver(() => setPaths(makePaths(element)));
    const visibility = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    resize.observe(element);
    visibility.observe(element);
    for (const node of element.querySelectorAll("[data-solution-node], [data-convergence]")) resize.observe(node);
    return () => {
      resize.disconnect();
      visibility.disconnect();
    };
  }, [host]);

  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none">
      {paths.map(({ d, related, pulse }, index) => (
        <g key={index}>
          <path d={d} stroke="#ff6518" strokeWidth="1" opacity={active !== null && related.includes(active) ? 0.8 : 0.32} className="motion-safe:transition-opacity" />
          {pulse && inView && !reduced && (
            <path d={d} stroke="#ffab80" strokeWidth="1.5" pathLength="100" strokeDasharray="3 97" strokeLinecap="round" opacity="0" className="motion-reduce:hidden">
              <animate attributeName="stroke-dashoffset" values="100;0;0" keyTimes="0;0.7;1" dur="5.6s" begin={`${index * 0.17}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;0.65;0.65;0;0" keyTimes="0;0.1;0.58;0.7;1" dur="5.6s" begin={`${index * 0.17}s`} repeatCount="indefinite" />
            </path>
          )}
        </g>
      ))}
    </svg>
  );
}
