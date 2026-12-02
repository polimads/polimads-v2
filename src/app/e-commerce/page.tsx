import type { Metadata } from "next";
import { Ecommerce360 } from "@/components/ecommerce/Ecommerce360";
import { ServiceArtwork } from "@/components/services/ServiceArtwork";
import { ServicePageHero } from "@/components/services/ServicePageHero";
import { contactHref } from "@/config/navigation";

const description = "Otimizamos a experiência de compra, a estrutura da plataforma e cada etapa da jornada para aproveitar melhor o potencial comercial do seu e-commerce.";

export const metadata: Metadata = {
  title: "Gestão de E-commerce 360°",
  description,
};

export default function EcommercePage() {
  return (
    <>
      <ServicePageHero
        category="E-commerce"
        title="Uma loja preparada para"
        highlight="transformar interesse em vendas."
        description={description}
        cta={{ label: "Conversar com um especialista", href: contactHref }}
        illustration={<ServiceArtwork service="e-commerce" />}
      />
      <Ecommerce360 />
    </>
  );
}
