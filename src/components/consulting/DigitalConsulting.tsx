import { Aperture, MessageSquare, Target } from "lucide-react";
import { ConsultingShowcase } from "./ConsultingShowcase";

const competencies = [
  { icon: Target, label: "Posicionamento estratégico" },
  { icon: MessageSquare, label: "Direcionamento de comunicação" },
  { icon: Aperture, label: "Eficiência na produção" },
];

export function DigitalConsulting() {
  return (
    <section id="consultoria-digital" tabIndex={-1} aria-labelledby="consulting-title" className="scroll-mt-16 border-t border-line bg-background">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-16 pb-10 sm:px-10 lg:px-14 lg:pt-24 xl:px-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center xl:gap-20">
          <div className="lg:col-start-2 lg:row-start-1">
            <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">
              Consultoria de canais digitais
            </p>
            <h2 id="consulting-title" className="mt-5 max-w-[17ch] text-balance font-display text-[clamp(1.85rem,3.5vw,3.5rem)] leading-[1.12] font-semibold tracking-[-0.035em]">
              Sua marca precisa ser percebida pelas <span className="text-accent">pessoas certas</span>.
            </h2>
            <p className="mt-5 max-w-[34rem] leading-relaxed text-muted sm:text-[1.0625rem]">
              Orientamos sua marca sobre como se posicionar, com quem conversar e quais formatos de comunicação explorar, conectando sua identidade aos objetivos comerciais do negócio.
            </p>
            <ul className="mt-7 max-w-[26rem] divide-y divide-line border-y border-line">
              {competencies.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 py-3 text-sm font-medium text-foreground">
                  <Icon size={17} strokeWidth={1.6} className="shrink-0 text-accent" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <ConsultingShowcase />
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 lg:mt-14 lg:flex-row lg:items-baseline lg:gap-8">
          <h3 className="shrink-0 text-xs font-medium tracking-[0.16em] text-accent uppercase">
            O que sua marca ganha
          </h3>
          <p className="max-w-[52rem] text-base leading-relaxed sm:text-lg">
            Mais percepção de valor. Menos desperdício de recursos. Uma comunicação que contribui para as vendas.
          </p>
        </div>
      </div>
    </section>
  );
}
