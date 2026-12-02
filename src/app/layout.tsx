import type { Metadata, Viewport } from "next";
import { Outfit, Syne } from "next/font/google";
import { FinalCTA } from "@/components/contact/FinalCTA";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionProvider } from "@/components/providers/MotionProvider";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Polimads | Agência de crescimento digital especializada em moda",
    template: "%s | Polimads",
  },
  description:
    "Agência de crescimento digital especializada em moda. Conectamos estratégia, tecnologia e performance para construir negócios mais eficientes e rentáveis.",
};

export const viewport: Viewport = {
  themeColor: "#101010",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${syne.variable} h-full antialiased`}
    >
      <body id="topo" className="min-h-svh bg-background text-foreground">
        <MotionProvider>
          <Header />
          <main id="conteudo" className="flex flex-1 scroll-mt-16 flex-col">
            {children}
            <FinalCTA />
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
