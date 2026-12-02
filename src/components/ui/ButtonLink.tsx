import type { ReactNode } from "react";
import { CommercialCTA } from "./CommercialCTA";

type ButtonLinkProps = {
  href?: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  compact?: boolean;
  variant?: "primary" | "secondary";
};

export function ButtonLink({
  href,
  children,
  className = "",
  onClick,
  compact,
  variant,
}: ButtonLinkProps) {
  return <CommercialCTA href={href} onClick={onClick} compact={compact} variant={variant} className={className}>{children}</CommercialCTA>;
}
