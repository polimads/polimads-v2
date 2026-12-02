export const objectives = ["Descoberta", "Consideração", "Conversão"] as const;
type Objective = (typeof objectives)[number];

export type CreativeFormat = {
  id: string;
  name: string;
  objective: Objective;
  category: string;
  description: string;
  indicators: readonly string[];
  image?: { src: `/images/creative-library/${string}.webp`; alt: string };
  video?: `/videos/creative-library/${string}.mp4`;
};

export const creativeFormats: readonly [CreativeFormat, ...CreativeFormat[]] = [
  {
    id: "fitting-room", name: "Provador", objective: "Conversão", category: "Demonstração",
    description: "Apresentação de peças no corpo, demonstrando caimento, combinação e possibilidades de uso.",
    indicators: ["CTR", "Taxa de conversão", "CPA"],
  },
  {
    id: "product-details", name: "Detalhes do produto", objective: "Consideração", category: "Produto",
    description: "Valorização dos detalhes, acabamento, tecido e diferenciais do produto.",
    indicators: ["Retenção", "CTR", "Taxa de conversão"],
  },
  {
    id: "lifestyle", name: "Lifestyle", objective: "Descoberta", category: "Editorial",
    description: "Inserção do produto em situações que geram identificação e desejo.",
    indicators: ["Alcance", "Retenção", "Engajamento"],
  },
  {
    id: "customer-experience", name: "Experiência real", objective: "Consideração", category: "Prova social",
    description: "Demonstração da experiência de compra e utilização do produto.",
    indicators: ["Retenção", "CTR", "CPA"],
  },
  {
    id: "commercial-offer", name: "Oferta comercial", objective: "Conversão", category: "Oferta",
    description: "Comunicação objetiva de uma oportunidade comercial e seus diferenciais.",
    indicators: ["CTR", "CPA", "ROAS"],
  },
  {
    id: "styling-tips", name: "Dicas de estilo", objective: "Descoberta", category: "Educacional",
    description: "Conteúdo que inspira novas combinações e aproxima a marca do cotidiano do público.",
    indicators: ["Retenção", "Salvamentos", "Engajamento"],
  },
];
