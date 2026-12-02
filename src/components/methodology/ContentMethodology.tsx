import { CreativeEfficiency } from "./CreativeEfficiency";
import { CreativeIntelligenceLibrary } from "./CreativeIntelligenceLibrary";
import { CreativeMethodologyFlow } from "./CreativeMethodologyFlow";

export function ContentMethodology() {
  return (
    <section id="metodologia-de-conteudos" tabIndex={-1} aria-labelledby="content-methodology-title" className="scroll-mt-16 border-t border-line bg-background">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-16 pb-10 sm:px-10 lg:px-14 lg:pt-24 xl:px-20">
        <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">Metodologia de conteúdos validados</p>
        <div className="mt-5 grid items-end gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 xl:gap-16">
          <h2 id="content-methodology-title" className="max-w-[25ch] text-balance font-display text-[clamp(1.85rem,3.5vw,3.5rem)] leading-[1.12] font-semibold tracking-[-0.035em]">
            Sua próxima produção não precisa começar do zero. <span className="text-accent">Ela pode começar com inteligência.</span>
          </h2>
          <div className="grid max-w-[40rem] gap-3 leading-relaxed text-muted sm:text-[1.0625rem]">
            <p>Desenvolvemos uma biblioteca de inteligência criativa que reúne formatos de conteúdos analisados por métricas de desempenho, considerando diferentes perfis de marcas, públicos e objetivos comerciais.</p>
            <p>Transformamos esse conhecimento em direcionamentos para que sua marca produza conteúdos com mais assertividade e aproveite melhor seus recursos.</p>
          </div>
        </div>
        <div className="mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] xl:gap-12">
          <CreativeIntelligenceLibrary />
          <CreativeMethodologyFlow />
        </div>
        <div className="mt-8 lg:mt-10"><CreativeEfficiency /></div>
        <div className="flex flex-col gap-3 pt-5 lg:flex-row lg:items-baseline lg:gap-8 lg:pt-6">
          <h3 className="shrink-0 text-xs font-medium tracking-[0.16em] text-accent uppercase">O que sua marca ganha</h3>
          <p className="text-base leading-relaxed sm:text-lg">
            Menos desperdício na produção de conteúdos e maior potencial de retorno sobre cada material produzido.
          </p>
        </div>
      </div>
    </section>
  );
}
