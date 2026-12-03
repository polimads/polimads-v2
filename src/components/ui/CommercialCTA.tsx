import { ArrowUpRight } from "lucide-react";
import { useId } from "react";
import type { CSSProperties, ReactNode } from "react";
import { commercialContactHref } from "@/lib/site-config";

type CommercialCTAProps = {
  children: ReactNode;
  className?: string;
  size?: "compact" | "default" | "large";
  href?: string;
  onClick?: () => void;
};

export function CommercialCTA({
  children,
  className = "",
  size = "default",
  href,
  onClick,
}: CommercialCTAProps) {
  const ctaId = useId();
  const phase = [...ctaId].reduce((sum, character) => sum + character.charCodeAt(0), 0) % 10;
  const destination = href ?? commercialContactHref;
  const compact = size === "compact";
  const large = size === "large";
  const width = compact ? "w-fit" : "w-full sm:w-fit";
  const circleSize = compact ? "cta-arrow--compact" : large ? "cta-arrow--large" : "";
  const labelSize = compact
    ? "min-h-8 px-4 text-xs"
    : large
      ? "min-h-[49px] px-5 py-2 text-[15px] sm:px-6 sm:text-base"
      : "min-h-11 px-5 py-2 text-sm sm:px-6 sm:text-[15px]";
  const classNames = `commercial-cta-capsule group relative inline-flex ${width} max-w-full items-center justify-between gap-[5px] rounded-full bg-[#101010] p-[5px] text-white shadow-[0_5px_16px_rgba(16,16,16,0.16)] motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[0_8px_22px_rgba(50,112,60,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6518] ${className}`;
  const arrow = (
    <span
      aria-hidden="true"
      className={`cta-arrow ${circleSize}`}
      style={{ "--cta-wave-delay": `${phase * 0.29 - 2.61}s` } as CSSProperties}
    >
      <ArrowUpRight
        size={compact ? 16 : large ? 21 : 19}
        strokeWidth={2.2}
        className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
      />
    </span>
  );
  const content = <span className={`cta-label flex min-w-0 flex-1 items-center justify-center rounded-full bg-[#FF6518] px-5 text-center font-bold leading-tight text-white [overflow-wrap:anywhere] ${labelSize}`}>{children}</span>;

  return <a href={destination} target="_blank" rel="noopener noreferrer" onClick={onClick} className={classNames}>{content}{arrow}</a>;
}
