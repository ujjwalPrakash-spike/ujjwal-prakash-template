// Single persistent, opaque navigation rail above all page content.
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconArrowUpRight, IconMenu2 } from "@tabler/icons-react";
import { useNavTone } from "@/hooks/useNavTone";
import { LogoBadge } from "@/components/ui/LogoBadge";
import { CONTACT_NAV_LINK, MAIN_NAV_LINKS, isActiveNavLink } from "@/lib/site/navigation";
import { NavigationDrawer } from "./NavigationDrawer";

export function Navbar() {
  const pathname = usePathname();
  const tone = useNavTone(pathname);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const showIndex = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };

  return (
    <>
      <header className="site-chrome" data-tone={tone}>
        <div className="site-chrome-rail">
          <LogoBadge className="shrink-0" />
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center justify-center gap-[clamp(0.65rem,1.4vw,1.6rem)]">
            {MAIN_NAV_LINKS.map((item) => {
              const active = isActiveNavLink(pathname, item.href);
              return (
                <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className="site-chrome-link">{item.title}</Link>
              );
            })}
          </nav>
          <Link href={CONTACT_NAV_LINK.href} aria-current={isActiveNavLink(pathname, CONTACT_NAV_LINK.href) ? "page" : undefined} className="site-chrome-contact hidden xl:inline-flex">
            Contact <IconArrowUpRight size={17} stroke={1.75} />
          </Link>
          <button type="button" aria-controls="site-index" aria-expanded={open} onClick={showIndex} className="xl:hidden flex items-center gap-3 min-h-11 pl-4 cursor-pointer font-mono text-xs uppercase tracking-wider">
            Index <IconMenu2 size={22} stroke={1.5} />
          </button>
        </div>
      </header>
      <NavigationDrawer dialogRef={dialogRef} pathname={pathname} onClose={() => setOpen(false)} />
    </>
  );
}

export default Navbar;
