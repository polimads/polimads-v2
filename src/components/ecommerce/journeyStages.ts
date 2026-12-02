export type ShopperPosition = readonly [x: number, z: number, facing: number];

type JourneyStage = {
  id: string;
  label: string;
  title: string;
  description: string;
  impact: string;
  shoppers: readonly ShopperPosition[];
};

const entrance: ShopperPosition[] = [
  [-1.66, 1.81, 2.8], [-0.57, 1.91, 3.1], [0.41, 1.73, 3.3], [1.47, 1.75, 3.0],
  [-1.82, 0.96, 2.6], [-0.70, 1.10, 2.8], [0.35, 0.93, 3.2], [1.57, 1.02, 3.7],
  [-1.57, 0.15, 2.7], [-0.58, 0.23, 2.6], [0.54, 0.29, 3.8], [1.66, 0.15, 3.6],
  [-1.27, -0.70, 2.3], [-0.43, -0.55, 2.5], [0.63, -0.57, 3.8], [1.70, -0.86, 4.3],
];

export const journeyStages = [
  {
    id: "entrada", label: "Entrada", title: "A primeira impressão importa.",
    description: "Analisamos a chegada do consumidor à loja, a velocidade de carregamento e a coerência entre a campanha e a página de destino.",
    impact: "Melhor aproveitamento do tráfego adquirido e menor potencial de abandono inicial.",
    shoppers: entrance,
  },
  {
    id: "navegacao", label: "Navegação", title: "Encontrar o produto certo.",
    description: "Avaliamos menus, filtros, categorias, buscas e a organização das coleções para facilitar a navegação.",
    impact: "Menos obstáculos entre o interesse do consumidor e a descoberta dos produtos.",
    shoppers: [
      [-1.65, -1.0, 3.1], [-0.89, -1.05, 3.0], [-0.12, -1.03, 3.24],
      [0.67, -1.02, 3.06], [1.61, -1.07, 3.3], [-1.43, 0.32, 1.57],
      [-1.42, 0.98, 1.57], [0.04, 0.56, -1.57], [0.05, 1.15, -1.57],
      [1.49, 0.59, 0.2], [1.79, 1.55, 1.3],
    ],
  },
  {
    id: "produto", label: "Produto", title: "Transformar interesse em desejo.",
    description: "Otimizamos descrições, SEO, imagens, informações de tamanho e estrutura dos cadastros.",
    impact: "Maior percepção de valor e segurança na decisão de compra.",
    shoppers: [
      [-1.55, -0.99, 3.02], [0.20, -1.01, 3.2], [1.44, -0.91, 3.3],
      [-1.32, 0.69, 1.33], [-0.52, 1.62, 3.12], [0.80, 1.25, -0.75], [1.45, 0.39, 0.04],
    ],
  },
  {
    id: "carrinho", label: "Carrinho", title: "Reduzir os motivos para desistir.",
    description: "Analisamos condições comerciais, frete, formas de pagamento e clareza das informações antes da finalização.",
    impact: "Melhor aproveitamento das intenções de compra já existentes.",
    shoppers: [[-1.19, 0.39, 2.77], [-0.18, 0.97, 1.19], [0.93, 0.45, 3.15], [1.61, 1.56, 1.5]],
  },
  {
    id: "checkout", label: "Checkout", title: "Facilitar a conclusão da venda.",
    description: "Identificamos pontos de atrito no fechamento da compra e oportunidades de otimização da plataforma.",
    impact: "Maior potencial de conversão e faturamento com o tráfego existente.",
    shoppers: [[0.70, -0.24, 3.14], [0.73, 0.71, 3.14]],
  },
] as const satisfies readonly JourneyStage[];

export const roomPitch = 5.1;
