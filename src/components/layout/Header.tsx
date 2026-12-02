"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contactHref, navigation } from "@/config/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-background">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-[#101010]"
      >
        Ir para o conteúdo
      </a>
      <div className="relative mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14 xl:px-20">
        <Link
          href="/"
          prefetch={false}
          className="flex items-center gap-2.5 text-foreground"
          onClick={closeMenu}
        >
          <span className="block h-4 w-[3px] bg-accent" aria-hidden />
          <span className="font-display text-[1.15rem] font-semibold tracking-[-0.04em]">
            Polimads
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Principal">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              aria-current={pathname === item.href ? "page" : undefined}
              className="text-sm text-muted transition-colors duration-200 hover:text-foreground aria-[current=page]:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <ButtonLink href={contactHref} compact className="w-auto">
              Vamos conversar
            </ButtonLink>
          </div>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">
              {open ? "Fechar menu" : "Abrir menu"}
            </span>
            {open ? (
              <X size={22} strokeWidth={1.5} aria-hidden />
            ) : (
              <Menu size={22} strokeWidth={1.5} aria-hidden />
            )}
          </button>
        </div>

        {open ? (
          <div
            id="menu-mobile"
            className="absolute inset-x-0 top-full border-t border-line bg-background-secondary lg:hidden"
          >
            <nav className="flex flex-col px-6 py-2" aria-label="Mobile">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={closeMenu}
                  className="border-b border-line py-4 text-base text-foreground aria-[current=page]:text-accent"
                >
                  {item.label}
                </Link>
              ))}
              <ButtonLink
                href={contactHref}
                onClick={closeMenu}
                compact
                className="my-4 w-full sm:w-full"
              >
                Vamos conversar
              </ButtonLink>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
