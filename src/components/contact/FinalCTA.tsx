import { HeartHandshake, Shirt, Target } from "lucide-react";
import { CommercialCTA } from "@/components/ui/CommercialCTA";
import { GrowthIllustration } from "./GrowthIllustration";

const highlights = [
  { icon: HeartHandshake, label: "Atendimento personalizado" },
  { icon: Shirt, label: "Especialização em moda" },
  { icon: Target, label: "Visão estratégica do negócio" },
];

export function FinalCTA() {
  return (
    <section id="contato" tabIndex={-1} aria-labelledby="final-cta-title" className="scroll-mt-16 bg-[#FF6518] px-3 py-3 sm:px-4 sm:py-4 lg:px-6 lg:py-6 xl:px-8 xl:py-8">
      <div className="mx-auto w-full max-w-[1504px]">
        <div className="mx-auto w-full max-w-[1440px] bg-white px-6 py-12 text-[#101010] sm:px-10 sm:py-16 lg:px-14 xl:px-20">
          <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#101010] uppercase">Vamos construir o próximo passo?</p>
              <h2 id="final-cta-title" className="mt-4 max-w-[18ch] text-balance font-display text-[clamp(2rem,4.6vw,4.75rem)] leading-[1.04] font-semibold tracking-[-0.045em]">
                Sua marca está pronta para o próximo nível de crescimento?
              </h2>
              <p className="mt-5 max-w-[39rem] leading-relaxed text-[#404040] sm:text-[1.0625rem]">
                Vamos entender o momento do seu negócio, identificar suas oportunidades e construir uma estratégia para uma operação digital mais eficiente, competitiva e rentável.
              </p>
              <CommercialCTA size="large" className="mt-6">Ver canais de contato</CommercialCTA>
            </div>
            <GrowthIllustration />
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#101010]/25 pt-5 text-[#101010] lg:mt-9">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-semibold">
                <Icon size={17} strokeWidth={1.7} className="shrink-0" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
