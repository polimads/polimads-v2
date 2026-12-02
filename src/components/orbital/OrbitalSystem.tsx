"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";
import { OrbitalFallback } from "./OrbitalFallback";

const OrbitalScene = dynamic(() => import("./OrbitalScene"), {
  ssr: false,
  loading: () => <OrbitalFallback />,
});

class OrbitalErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <OrbitalFallback />;
    return this.props.children;
  }
}

export function OrbitalSystem() {
  return (
    <div
      id="solucoes"
      tabIndex={-1}
      role="img"
      aria-label="Estratégia, Performance, Tecnologia e Inteligência orbitam o Crescimento Digital"
      className="relative z-0 h-[min(88vw,420px)] w-full scroll-mt-16 sm:h-[480px] lg:h-full lg:min-h-[480px]"
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <OrbitalErrorBoundary>
          <OrbitalScene />
        </OrbitalErrorBoundary>
      </div>
    </div>
  );
}
