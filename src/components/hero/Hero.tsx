import { OrbitalSystem } from "@/components/orbital/OrbitalSystem";
import { HeroCopy } from "./HeroCopy";
import { Pillars } from "./Pillars";

export function Hero() {
  return (
    <section id="sobre" className="flex min-h-[calc(100svh-4rem)] flex-1 scroll-mt-16 flex-col" aria-labelledby="hero-title">
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col lg:grid lg:grid-cols-2 lg:items-center">
        <HeroCopy />
        <OrbitalSystem />
      </div>
      <div className="mx-auto w-full max-w-[1440px]">
        <Pillars />
      </div>
    </section>
  );
}
