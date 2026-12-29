import { contactHref } from "@/config/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Pillars } from "./Pillars";

import { GrowthSteps } from "./GrowthSteps";

export function Hero() {
  return (
    <section id="sobre" aria-labelledby="hero-title" className="bg-white text-[#101010]">
      <div data-home-hero className="relative isolate flex min-h-[calc(100svh-8.5rem)] w-full items-center justify-center overflow-hidden bg-white px-6 py-14 sm:px-10 lg:px-14 xl:px-20">
        <GrowthSteps />
        <div className="relative z-10 mx-auto flex w-full max-w-[1050px] flex-col items-center text-center">
          <p className="text-[0.64rem] font-medium tracking-[0.2em] text-[#555555] uppercase sm:text-xs">
            Agência especializada no crescimento digital de marcas
          </p>
          <h1 id="hero-title" className="mt-5 max-w-[24ch] text-balance font-display text-[clamp(2.2rem,5.4vw,5rem)] leading-[1.03] font-semibold tracking-[-0.045em] text-[#101010]">
            <span className="block">Simplificando seu caminho</span>
            <span className="block">para o <span className="text-[#FF6518]">sucesso no digital.</span></span>
          </h1>
          <p className="mt-5 max-w-[46ch] text-pretty text-[0.95rem] leading-relaxed text-[#555555] sm:text-lg">
            Conectamos estratégia, tecnologia e performance para construir negócios digitais mais eficientes e rentáveis.
          </p>
          <div className="mt-7 w-full sm:mt-8 sm:w-auto">
            <ButtonLink href={contactHref} size="large" className="mx-auto">
              Pronto para dar o START de verdade no digital?
            </ButtonLink>
          </div>
        </div>
      </div>
      <Pillars />
    </section>
  );
}
