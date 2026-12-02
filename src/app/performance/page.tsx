import type { Metadata } from "next";
import { AdsManagement } from "@/components/ads/AdsManagement";
import { DigitalConsulting } from "@/components/consulting/DigitalConsulting";
import { ServiceArtwork } from "@/components/services/ServiceArtwork";
import { ServicePageHero } from "@/components/services/ServicePageHero";
import { contactHref } from "@/config/navigation";

const description = "Conectamos gestão de anúncios, posicionamento e inteligência de mercado para construir uma operação digital mais eficiente e rentável.";

export const metadata: Metadata = {
  title: "Performance e Gestão de Anúncios para Moda",
  description,
};

export default function PerformancePage() {
  return (
    <>
      <ServicePageHero
        category="Performance"
        title="Estratégia para vender mais."
        highlight="Inteligência para crescer melhor."
        description={description}
        cta={{ label: "Conversar com um especialista", href: contactHref }}
        illustration={<ServiceArtwork service="performance" />}
      />
      <AdsManagement />
      <DigitalConsulting />
    </>
  );
}
