import { Banknote, MessageCircle, Shirt, Target } from "lucide-react";
import { adsManagementId } from "@/config/navigation";
import { AdsProfitabilitySimulator } from "./AdsProfitabilitySimulator";
import { AdsReveal } from "./AdsReveal";

const differentiators = [
  { icon: Target, title: "Estratégia personalizada", description: "Campanhas alinhadas ao momento comercial da marca." },
  { icon: Shirt, title: "Especialização em moda", description: "Conhecimento das particularidades do segmento." },
  { icon: MessageCircle, title: "Atendimento humanizado", description: "Proximidade e acompanhamento estratégico." },
  { icon: Banknote, title: "Visão financeira", description: "Decisões que consideram mais do que faturamento." },
];

export function AdsManagement() {
  return (
    <section
      id={adsManagementId}
      tabIndex={-1}
      aria-labelledby="ads-management-title"
      className="scroll-mt-16 border-t border-line bg-background"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-16 pb-10 sm:px-10 lg:px-14 lg:pt-24 xl:px-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center xl:gap-20">
          <AdsReveal>
            <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">
              Gestão personalizada de anúncios
            </p>
            <h2
              id="ads-management-title"
              className="mt-5 max-w-[17ch] text-balance font-display text-[clamp(1.85rem,3.5vw,3.5rem)] leading-[1.12] font-semibold tracking-[-0.035em]"
            >
              Não basta vender mais. É preciso <span className="text-accent">crescer com rentabilidade</span>.
            </h2>
            <p className="mt-5 max-w-[34rem] leading-relaxed text-muted sm:text-[1.0625rem]">
              Uma gestão de anúncios que entende o momento da sua marca, respeita sua estratégia comercial
              e acompanha o impacto de cada investimento no negócio.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6">
              {differentiators.map(({ icon: Icon, title, description }) => (
                <li key={title} className="min-w-0 border-t border-line pt-3">
                  <Icon size={19} strokeWidth={1.6} className="mb-2.5 text-accent" aria-hidden="true" />
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="mt-1 max-w-[26ch] text-sm leading-snug text-muted">{description}</p>
                </li>
              ))}
            </ul>
          </AdsReveal>
          <AdsReveal className="min-w-0">
            <AdsProfitabilitySimulator />
          </AdsReveal>
        </div>
        <AdsReveal className="mt-10 flex flex-col gap-3 border-t border-line pt-6 lg:mt-14 lg:flex-row lg:items-baseline lg:gap-8">
          <h3 className="shrink-0 text-xs font-medium tracking-[0.16em] text-accent uppercase">
            O que sua marca ganha
          </h3>
          <p className="max-w-[52rem] text-base leading-relaxed sm:text-lg">
            Mais controle sobre o investimento. Mais eficiência na aquisição de clientes. Mais potencial de rentabilidade.
          </p>
        </AdsReveal>
      </div>
    </section>
  );
}
