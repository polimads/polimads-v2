import { commercialContactHref, contactChannelsId } from "@/lib/site-config";

export const adsManagementId = "gestao-de-anuncios";
export const solutionsEcosystemId = "nossas-solucoes";
export const solutionsHref = `#${solutionsEcosystemId}`;
export const contentsHref = "/conteudos";
export const contentMethodologyHref = "#metodologia-de-conteudos";
export const contactSectionHref = "#contato";
export { contactChannelsId };
export const contactHref = commercialContactHref;

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/performance", label: "Performance" },
  { href: "/e-commerce", label: "E-commerce" },
  { href: contentsHref, label: "Conteúdos" },
  { href: "/live", label: "Live" },
] as const;

export const solutionLinks = [
  { href: `/performance#${adsManagementId}`, label: "Gestão de anúncios" },
  { href: "/performance#consultoria-digital", label: "Consultoria de canais digitais" },
  { href: "/e-commerce", label: "Gestão de E-commerce 360°" },
  { href: contentsHref, detailHref: `${contentsHref}${contentMethodologyHref}`, label: "Metodologia de conteúdos validados" },
  { href: "/live", label: "Live Shop" },
] as const;
