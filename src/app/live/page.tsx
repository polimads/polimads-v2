import type { Metadata } from "next";
import { LiveShop } from "@/components/live-shop/LiveShop";
import { ServiceArtwork } from "@/components/services/ServiceArtwork";
import { ServicePageHero } from "@/components/services/ServicePageHero";
import { contactHref } from "@/config/navigation";

const description = "Estruturamos ações comerciais ao vivo que conectam produtos, ofertas, comunicação e oportunidades de faturamento com atenção à margem do negócio.";

export const metadata: Metadata = {
  title: "Estratégia de Live Shop",
  description,
};

export default function LivePage() {
  return (
    <>
      <ServicePageHero
        category="Live"
        title="Sua audiência ao vivo."
        highlight="Sua estratégia em ação."
        description={description}
        cta={{ label: "Conversar com um especialista", href: contactHref }}
        illustration={<ServiceArtwork service="live" />}
      />
      <LiveShop />
    </>
  );
}
