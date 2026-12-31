// Brand wordmark used across navigation and footer; inherits surface contrast.
import Link from "next/link";

interface LogoBadgeProps {
  className?: string;
  onClick?: () => void;
  brandName?: string;
  size?: "default" | "hero" | "footer" | "bar" | "bar-scrolled";
}

export function LogoBadge({
  className = "",
  onClick,
  brandName = "APEX WORKS",
  size = "default",
}: LogoBadgeProps) {
  const isCompact = size === "bar-scrolled" || size === "footer";
  return (
    <Link href="/" onClick={onClick} aria-label={brandName} className={`inline-flex items-center gap-2.5 text-current transition-opacity hover:opacity-70 ${className}`}>
      <span aria-hidden="true" className="font-medium text-2xl leading-none tracking-[-0.12em]">A<span className="logo-slash text-accent-signal">/</span></span>
      <span className={`font-mono uppercase tracking-[-0.05em] font-semibold whitespace-nowrap ${isCompact ? "text-xs" : "text-sm"}`}>{brandName}</span>
    </Link>
  );
}

export default LogoBadge;
