// Compact mobile navigation with native dialog focus management and dismissal.
"use client";

import { useEffect, type RefObject } from "react";
import Link from "next/link";
import { IconArrowUpRight, IconX } from "@tabler/icons-react";
import { CONTACT_NAV_LINK, MAIN_NAV_LINKS, isActiveNavLink } from "@/lib/site/navigation";

interface NavigationDrawerProps {
  dialogRef: RefObject<HTMLDialogElement | null>;
  pathname: string;
  onClose: () => void;
}

export function NavigationDrawer({ dialogRef, pathname, onClose }: NavigationDrawerProps) {
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleResize = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", handleResize);
    return () => desktop.removeEventListener("change", handleResize);
  }, [dialogRef]);

  return (
    <dialog id="site-index" ref={dialogRef} aria-labelledby="site-index-title" className="site-index" onClose={onClose} data-lenis-prevent onClick={(event) => {
      if (event.target === event.currentTarget) dialogRef.current?.close();
    }}>
      <div className="p-5 sm:p-7">
        <div className="flex items-center justify-between pb-3 border-b border-white/20">
          <h2 id="site-index-title" className="font-mono text-xs uppercase tracking-widest text-white/60">Index</h2>
          <button type="button" aria-label="Close index" className="grid size-11 place-items-center cursor-pointer hover:text-accent-signal" onClick={() => dialogRef.current?.close()}><IconX size={24} /></button>
        </div>
        <nav aria-label="Mobile navigation">
          {[{ title: "Home", href: "/" }, ...MAIN_NAV_LINKS, CONTACT_NAV_LINK].map((item) => {
            const active = isActiveNavLink(pathname, item.href);
            return (
              <Link key={item.href} href={item.href} onClick={() => dialogRef.current?.close()} aria-current={active ? "page" : undefined} className={`group flex justify-between items-center gap-6 min-h-12 py-3 border-b border-white/15 text-[clamp(1.5rem,5vw,2.5rem)] tracking-tight ${active ? "text-accent-signal" : "text-white hover:text-accent-signal"}`}>
                {item.title}<IconArrowUpRight size={22} stroke={1.5} className="shrink-0" />
              </Link>
            );
          })}
        </nav>
      </div>
    </dialog>
  );
}
