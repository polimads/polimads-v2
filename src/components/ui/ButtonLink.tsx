import type { ReactNode } from "react";
import { CommercialCTA } from "./CommercialCTA";

type ButtonLinkProps = {
  href?: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  size?: "compact" | "default" | "large";
};

export function ButtonLink({
  href,
  children,
  className = "",
  onClick,
  size,
}: ButtonLinkProps) {
  return <CommercialCTA href={href} onClick={onClick} size={size} className={className}>{children}</CommercialCTA>;
}
