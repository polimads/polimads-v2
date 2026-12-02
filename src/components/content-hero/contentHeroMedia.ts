export const contentHeroMedia = [
  {
    id: "behavior", name: "Comportamento",
    alt: "Pessoa observa o caimento de um casaco no espelho do provador",
    image: "/images/content-hero/behavior.webp",
    video: "/videos/content-hero/behavior.mp4",
  },
  {
    id: "identity", name: "Identidade",
    alt: "Detalhe de costura, tecido e botão de uma peça de roupa",
    image: "/images/content-hero/identity.webp",
    video: "/videos/content-hero/identity.mp4",
  },
  {
    id: "creativity", name: "Criatividade",
    alt: "Bastidores de um ensaio de moda com câmera e iluminação de estúdio",
    image: "/images/content-hero/creativity.webp",
    video: "/videos/content-hero/creativity.mp4",
  },
] as const;

export type ContentHeroSubject = (typeof contentHeroMedia)[number]["id"];
