import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { commercialContactHref } from "@/lib/site-config";
import { QuestionAccordion } from "./QuestionAccordion";

const questions = [
  {
    question: "Para quem é a Polimads?",
    answer: "Para marcas que desejam desenvolver sua operação digital com estratégia, inteligência comercial e foco em rentabilidade. Nossa especialização está no mercado de moda, considerando operações de varejo, atacado, lojas físicas e e-commerce.",
  },
  {
    question: "Quanto preciso investir?",
    answer: "O investimento é definido de acordo com o momento da sua marca, sua estrutura, seus objetivos comerciais e as oportunidades identificadas. Cada proposta é construída de forma personalizada.",
  },
  {
    question: "Preciso contratar todas as soluções?",
    answer: "Não. As soluções podem ser estruturadas conforme as necessidades do seu negócio. Avaliamos quais competências fazem mais sentido para o momento da sua marca.",
  },
  {
    question: "Como funciona a metodologia de trabalho?",
    answer: "Começamos entendendo o negócio, seus desafios e objetivos. A partir disso, estruturamos um planejamento personalizado, acompanhamos os indicadores e identificamos continuamente oportunidades de melhoria.",
  },
  {
    question: "A Polimads também orienta a produção de conteúdos?",
    answer: "Sim. Utilizamos nossa metodologia de conteúdos validados para orientar formatos, abordagens e produções alinhadas ao público, à identidade da marca e aos objetivos comerciais.",
  },
  {
    question: "Como vocês tratam os dados dos clientes?",
    answer: "Respeitamos a confidencialidade das informações comerciais e estratégicas de cada negócio. Resultados, indicadores e materiais proprietários não são divulgados sem autorização.",
  },
  {
    question: "Como funciona o primeiro contato?",
    answer: "Iniciamos com uma conversa para conhecer sua marca, entender o momento da operação e identificar como a Polimads pode contribuir para o desenvolvimento do seu negócio.",
  },
] as const;

export function FrequentlyAskedQuestions() {
  return (
    <section id="perguntas-frequentes" aria-labelledby="faq-title" className="scroll-mt-16 bg-background">
      <div className="mx-auto grid w-full max-w-[1440px] items-start gap-7 px-6 py-12 sm:px-10 sm:py-15 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.85fr)] lg:gap-12 lg:px-14 lg:py-19 xl:gap-18 xl:px-20">
        <div>
          <p className="text-xs font-medium tracking-[0.19em] text-accent uppercase">Antes do próximo passo</p>
          <h2 id="faq-title" className="mt-4 max-w-[15ch] text-balance font-display text-[clamp(1.9rem,3.6vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.04em] text-[#f3f0ed]">
            Boas relações começam com <span className="font-serif font-normal text-accent italic">clareza.</span>
          </h2>
          <p className="mt-4 max-w-[32ch] text-base leading-relaxed text-muted">
            Reunimos algumas das principais perguntas sobre nosso trabalho e a forma como construímos nossas parcerias.
          </p>
        </div>
        <div className="min-w-0">
          <QuestionAccordion questions={questions} initialOpen={0} />
          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-sm">
            <p className="text-muted">Ainda tem alguma dúvida?</p>
            <Link href={commercialContactHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-[#f3f0ed] hover:text-accent">
              Vamos conversar sobre a sua marca. <ArrowUpRight className="shrink-0 text-accent" size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
