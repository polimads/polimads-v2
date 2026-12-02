import { existsSync } from "node:fs";
import { join } from "node:path";
import { BrandCarousel } from "./BrandCarousel";
import { brands, type Brand } from "./brands";
import { CommercialCTA } from "@/components/ui/CommercialCTA";

function available<T extends string>(path?: T) {
  return path && existsSync(join(process.cwd(), "public", path)) ? path : undefined;
}

const gallery = brands.filter(({ enabled }) => enabled).map((brand: Brand) => ({
  id: brand.id,
  name: brand.name,
  mediaType: brand.mediaType,
  instagramPost: brand.instagramPost,
  objectPosition: brand.objectPosition,
  video: brand.mediaType === "video" ? available(brand.video) : undefined,
  poster: brand.poster ?? brand.image,
}));

export function BrandUniverse() {
  return (
    <section id="universo-das-marcas" aria-labelledby="brand-universe-title" className="relative scroll-mt-16 border-t border-[#e5e5e5] bg-white pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-12">
      <div className="mx-auto max-w-[1440px] px-6 text-center sm:px-10">
        <p className="text-xs font-medium tracking-[0.19em] text-accent uppercase">Nosso universo</p>
        <h2 id="brand-universe-title" className="mt-3 text-balance font-display text-[clamp(1.9rem,4vw,4.125rem)] leading-[1.1] font-semibold tracking-[-0.04em] text-[#101010]">
          Marcas que confiam em nós.
        </h2>
      </div>
      <div className="mt-7 sm:mt-9"><BrandCarousel brands={gallery} /></div>
      <div className="mx-auto mt-8 flex w-full max-w-[1440px] justify-center px-6 sm:mt-10 sm:px-10">
        <CommercialCTA>Faça parte você também</CommercialCTA>
      </div>
    </section>
  );
}
