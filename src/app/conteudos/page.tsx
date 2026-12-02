import type { Metadata } from "next";
import { ContentHeroGallery } from "@/components/content-hero/ContentHeroGallery";
import { ContentMethodology } from "@/components/methodology/ContentMethodology";
import { ServicePageHero } from "@/components/services/ServicePageHero";
import { contactHref } from "@/config/navigation";

export const metadata: Metadata = {
  title: "Inteligência Criativa e Conteúdos Validados para Moda",
  description: "Conheça a metodologia de inteligência criativa da Polimads, que conecta análise de desempenho, comportamento do consumidor e direcionamento de conteúdos para marcas de moda.",
};

export default function ContentsPage() {
  return (
    <>
      <ServicePageHero
        category="Inteligência criativa"
        title="A criatividade tem muitas possibilidades."
        highlight="Os dados dão direção."
        description="Conectamos criatividade, comportamento do consumidor e inteligência de dados para orientar produções que respeitam a identidade da sua marca e contribuem para seus objetivos comerciais."
        cta={{ label: "Conheça nossa metodologia", href: contactHref }}
        illustration={<ContentHeroGallery />}
        editorial
      />
      <ContentMethodology />
    </>
  );
}
