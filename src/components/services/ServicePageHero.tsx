import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";

type ServicePageHeroProps = {
  category: string;
  title: string;
  highlight: string;
  description: string;
  cta: { label: string; href: string };
  illustration: ReactNode;
  editorial?: boolean;
};

export function ServicePageHero({ category, title, highlight, description, cta, illustration, editorial = false }: ServicePageHeroProps) {
  return (
    <section aria-labelledby="service-page-title" className="overflow-hidden bg-background">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-6 px-6 pt-12 pb-8 sm:px-10 md:grid-cols-[1.2fr_0.8fr] md:gap-10 md:py-12 lg:px-14 lg:py-15 xl:px-20">
        <div className="min-w-0">
          <p className="text-xs font-medium tracking-[0.19em] text-accent uppercase">{category}</p>
          <h1 id="service-page-title" className="mt-4 max-w-[24ch] text-balance font-display text-[clamp(1.95rem,4vw,4rem)] leading-[1.08] font-semibold tracking-[-0.045em] text-[#f3f0ed]">
            {title} <span className={editorial ? "font-serif font-normal text-accent italic" : "text-accent"}>{highlight}</span>
          </h1>
          <p className="mt-4 max-w-[40rem] leading-relaxed text-muted sm:text-[1.0625rem]">{description}</p>
          <div className="mt-6">
            <ButtonLink href={cta.href} size="large">
              {cta.label}
            </ButtonLink>
          </div>
        </div>
        <div className={`mx-auto w-full ${editorial ? "max-w-[30rem]" : "max-w-[26rem] bg-[radial-gradient(ellipse_at_center,#ff651812,transparent_65%)]"}`}>
          {illustration}
        </div>
      </div>
    </section>
  );
}
