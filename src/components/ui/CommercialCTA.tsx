import { ArrowUpRight } from "lucide-react";
import { useId } from "react";
import type { CSSProperties, ReactNode } from "react";
import { commercialContactHref } from "@/lib/site-config";

type CommercialCTAProps = {
  children: ReactNode;
  className?: string;
  compact?: boolean;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
};

export function CommercialCTA({
  children,
  className = "",
  compact = false,
  href,
  onClick,
  variant = "primary",
}: CommercialCTAProps) {
  const ctaId = useId();
  const phase = [...ctaId].reduce((sum, character) => sum + character.charCodeAt(0), 0) % 10;
  const destination = href ?? commercialContactHref;
  const primary = variant === "primary";
  const width = compact ? "w-fit" : "w-full sm:w-fit";
  const size = compact ? "min-h-10 gap-2 px-3 text-sm" : "min-h-[60px] gap-4 px-5 py-2 text-[15px] sm:text-base";
  const appearance = primary
    ? "border border-[#FF6518] bg-[#FF6518] text-[#101010] shadow-[0_4px_16px_rgba(255,101,24,0.2)] hover:shadow-[0_8px_22px_rgba(255,101,24,0.28)]"
    : "border border-[#FF6518] bg-transparent text-[#FF6518] hover:bg-[#FF6518]/10";
  const classNames = `group inline-flex ${width} max-w-full items-center justify-between rounded-[3px] text-left font-semibold tracking-wide motion-safe:transition-[transform,background-color,box-shadow,color,border-color] motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6518] ${size} ${appearance} ${className}`;
  const arrow = primary ? (
    <span
      aria-hidden="true"
      className={`cta-arrow ${compact ? "cta-arrow--compact" : ""}`}
      style={{ "--cta-wave-delay": `${phase * 0.29 - 2.61}s` } as CSSProperties}
    >
      <ArrowUpRight
        size={compact ? 15 : 19}
        strokeWidth={2.1}
        className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
      />
    </span>
  ) : (
    <ArrowUpRight
      aria-hidden="true"
      size={17}
      strokeWidth={1.7}
      className="shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
    />
  );
  const content = <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>;

  return <a href={destination} target="_blank" rel="noopener noreferrer" onClick={onClick} className={classNames}>{content}{arrow}</a>;
}
