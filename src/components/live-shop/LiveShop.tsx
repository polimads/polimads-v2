import { CalendarDays, Layers, MessageSquare, Tag } from "lucide-react";
import { LiveCommercialImpact } from "./LiveCommercialImpact";
import { LiveShopExperience } from "./LiveShopExperience";

const skills = [
  { icon: CalendarDays, name: "Planejamento comercial", description: "Definição dos objetivos e organização da ação." },
  { icon: Tag, name: "Precificação estratégica", description: "Ofertas planejadas considerando as margens." },
  { icon: MessageSquare, name: "Comunicação de vendas", description: "Argumentos, abordagem e estímulos à compra." },
  { icon: Layers, name: "Estrutura da Live Shop", description: "Sequência de apresentação e dinâmica comercial." },
];

export function LiveShop() {
  return (
    <section id="live-shop" aria-labelledby="live-shop-title" className="scroll-mt-16 border-t border-line bg-background">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-16 pb-10 sm:px-10 lg:px-14 lg:pt-24 xl:px-20">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10 xl:gap-16">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Estratégia de Live Shop</p>
            <h2 id="live-shop-title" className="mt-5 max-w-[19ch] text-balance font-display text-[clamp(1.85rem,3.5vw,3.5rem)] leading-[1.12] font-semibold tracking-[-0.035em]">
              Transforme sua audiência em <span className="text-accent">oportunidades reais de faturamento.</span>
            </h2>
            <div className="mt-5 grid max-w-[37rem] gap-3 leading-relaxed text-muted sm:text-[1.0625rem]">
              <p>Uma live de sucesso começa muito antes de entrar ao vivo. Estruturamos a estratégia comercial da sua marca, conectando a seleção de produtos, precificação, comunicação e dinâmica de apresentação.</p>
              <p>Planejamos cada etapa para que sua marca aproveite o potencial de venda da audiência, sem perder de vista a rentabilidade da operação.</p>
            </div>
            <ul className="mt-7 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-4 gap-y-5 sm:gap-x-6">
              {skills.map(({ icon: Icon, name, description }) => (
                <li key={name} className="min-w-0 border-t border-line pt-3">
                  <Icon size={18} strokeWidth={1.6} className="mb-2 text-accent" aria-hidden="true" />
                  <h3 className="text-sm font-semibold">{name}</h3>
                  <p className="mt-1 text-sm leading-snug text-muted">{description}</p>
                </li>
              ))}
            </ul>
          </div>
          <LiveShopExperience />
        </div>
        <div className="mt-8 lg:mt-10"><LiveCommercialImpact /></div>
        <div className="flex flex-col gap-3 pt-5 lg:flex-row lg:items-baseline lg:gap-8 lg:pt-6">
          <h3 className="shrink-0 text-xs font-medium tracking-[0.16em] text-accent uppercase">O que sua marca ganha</h3>
          <p className="text-base leading-relaxed sm:text-lg">
            Novas oportunidades de faturamento, maior potencial de giro de estoque e ações comerciais planejadas para preservar a rentabilidade.
          </p>
        </div>
      </div>
    </section>
  );
}
