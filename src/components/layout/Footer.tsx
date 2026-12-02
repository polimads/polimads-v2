import Link from "next/link";
import { contactChannelsId, navigation, solutionLinks } from "@/config/navigation";
import { contactChannels, siteConfig } from "@/lib/site-config";
import { CommercialCTA } from "@/components/ui/CommercialCTA";

const year = new Date().getUTCFullYear();
const linkStyle = "inline-flex min-h-9 items-center text-sm text-muted hover:text-foreground";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-background">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-12 sm:px-10 lg:px-14 lg:pt-16 xl:px-20">
        <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.65fr_1.2fr_0.8fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" prefetch={false} className="inline-flex items-center gap-2.5 text-foreground">
              <span className="block h-4 w-[3px] bg-accent" aria-hidden="true" />
              <span className="font-display text-[1.15rem] font-semibold tracking-[-0.04em]">{siteConfig.name}</span>
            </Link>
            <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-muted">
              Estratégia, inteligência e performance para marcas que desejam crescer com rentabilidade.
            </p>
          </div>
          <nav aria-label="Navegação do rodapé">
            <h2 className="font-display text-base font-semibold">Navegação</h2>
            <ul className="mt-2">
              {navigation.map(({ href, label }) => <li key={href}><Link href={href} prefetch={false} className={linkStyle}>{label}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Nossas soluções">
            <h2 className="font-display text-base font-semibold">Nossas soluções</h2>
            <ul className="mt-2">
              {solutionLinks.map((item) => (
                <li key={item.href}>
                  <Link href={"detailHref" in item ? item.detailHref : item.href} prefetch={false} className={linkStyle}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="scroll-mt-20">
            <h2 className="font-display text-base font-semibold">Conecte-se</h2>
            <CommercialCTA variant="secondary" className="mt-3">Ver canais de contato</CommercialCTA>
            <ul id={contactChannelsId} tabIndex={-1} className="mt-3 scroll-mt-20">
              {contactChannels.map(({ href, name }) => href && <li key={name}><a href={href} className={linkStyle}>{name}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-4 border-t border-line pt-4 text-xs text-muted">
          <p>© {year} {siteConfig.name}. Todos os direitos reservados.</p>
          {siteConfig.privacy && <a className="inline-flex min-h-9 items-center hover:text-foreground" href={siteConfig.privacy}>Política de privacidade</a>}
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none mx-auto mt-6 max-w-[1440px] select-none">
        <svg viewBox="0 0 800 155" className="w-full" focusable="false">
          <text x="400" y="137" textAnchor="middle" textLength="715" lengthAdjust="spacingAndGlyphs" fill="none" stroke="#34302e" strokeWidth="1" className="font-display text-[142px] font-semibold tracking-tight">
            {siteConfig.name}
          </text>
        </svg>
      </div>
    </footer>
  );
}
