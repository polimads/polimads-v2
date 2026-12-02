import type { Metadata } from "next";
import { BrandUniverse } from "@/components/brands/BrandUniverse";
import { Hero } from "@/components/hero/Hero";
import { BusinessTransformation } from "@/components/home/BusinessTransformation";
import { FrequentlyAskedQuestions } from "@/components/home/FrequentlyAskedQuestions";
import { SolutionsEcosystem } from "@/components/solutions/SolutionsEcosystem";

export const metadata: Metadata = {
  description: "Conheça a Polimads, agência especializada em crescimento digital para marcas de moda, e sua metodologia de inteligência criativa.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <BrandUniverse />
      <SolutionsEcosystem />
      <BusinessTransformation />
      <FrequentlyAskedQuestions />
    </>
  );
}
