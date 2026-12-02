export const pillars = [
  {
    id: "positioning",
    label: "Posicionamento",
    title: "Como sua marca deve ser percebida?",
    description: "Orientamos a construção de uma identidade comercial coerente com o mercado, o produto e o valor que sua marca deseja transmitir.",
    benefit: "Maior percepção de valor dos produtos.",
  },
  {
    id: "audience",
    label: "Público",
    title: "Com quem sua marca precisa conversar?",
    description: "Identificamos perfis de consumidores, seus interesses, comportamentos e motivações de compra.",
    benefit: "Menos recursos direcionados a públicos pouco relevantes.",
  },
  {
    id: "communication",
    label: "Comunicação",
    title: "Como transformar interesse em desejo?",
    description: "Direcionamos a linguagem, os argumentos comerciais e os formatos de comunicação adequados a cada canal.",
    benefit: "Maior potencial de gerar interesse e intenção de compra.",
  },
  {
    id: "production",
    label: "Produção",
    title: "Quais materiais realmente vale a pena produzir?",
    description: "Orientamos a produção de materiais relevantes para as redes sociais, campanhas e demais canais digitais.",
    benefit: "Melhor aproveitamento do orçamento de produção.",
  },
] as const;

export type PillarId = (typeof pillars)[number]["id"];
export type MediaSlot = 0 | 1;

export type ConsultingAsset = {
  image: `/images/consulting/${string}.webp`;
  alt: string;
  video?: `/videos/consulting/${string}.mp4`;
};

export const consultingMedia: Partial<Record<PillarId, Partial<Record<MediaSlot, ConsultingAsset>>>> = {};
