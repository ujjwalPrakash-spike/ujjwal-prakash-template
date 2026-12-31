// Secondary navigation panel docked seamlessly beneath the global navigation rail.
import type { ReactNode } from "react";

interface SubnavRailProps {
  label: string;
  children: ReactNode;
}

export function SubnavRail({ label, children }: SubnavRailProps) {
  return (
    <aside aria-label={label} className="site-subnav">
      <div className="site-subnav-rail">{children}</div>
    </aside>
  );
}
