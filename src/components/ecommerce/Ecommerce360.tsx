import { ConversionImpact } from "./ConversionImpact";
import { StoreJourney } from "./StoreJourney";

export function Ecommerce360() {
  return (
    <section id="ecommerce-360" aria-labelledby="ecommerce-360-title" className="scroll-mt-16 border-t border-line bg-background">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-16 pb-10 sm:px-10 lg:px-14 lg:pt-24 xl:px-20">
        <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">
          Gestão de E-commerce 360°
        </p>
        <h2 id="ecommerce-360-title" className="mt-5 max-w-[24ch] text-balance font-display text-[clamp(1.85rem,3.5vw,3.5rem)] leading-[1.12] font-semibold tracking-[-0.035em]">
          Sua próxima venda pode estar <span className="text-accent">dentro da sua própria loja</span>.
        </h2>
        <p className="mt-5 max-w-[43rem] leading-relaxed text-muted sm:text-[1.0625rem]">
          Atrair consumidores é apenas parte da estratégia. Analisamos toda a jornada de compra do seu e-commerce, identificando oportunidades de melhoria que contribuem para transformar mais visitantes em clientes.
        </p>
        <div className="mt-8 lg:mt-10"><StoreJourney /></div>
        <div className="mt-8"><ConversionImpact /></div>
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 lg:mt-14 lg:flex-row lg:items-baseline lg:gap-8">
          <h3 className="shrink-0 text-xs font-medium tracking-[0.16em] text-accent uppercase">O que sua marca ganha</h3>
          <p className="text-base leading-relaxed sm:text-lg">
            Mais oportunidades de faturamento, sem necessariamente aumentar seu investimento em anúncios.
          </p>
        </div>
      </div>
    </section>
  );
}
