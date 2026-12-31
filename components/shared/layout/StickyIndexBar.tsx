// In-page chapter links and search docked to the shared navigation rail.
"use client";

import React, { useEffect, useState, useRef, useMemo } from "react";
import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { NAV_HEIGHT } from "@/lib/tokens";
import { SubnavRail } from "./SubnavRail";

export interface IndexBarItem {
  id: string;
  label: string;
  href?: string;
  isExternalLink?: boolean;
}

interface StickyIndexBarProps {
  items: readonly IndexBarItem[] | IndexBarItem[];
  trailing?: React.ReactNode;
}

export function StickyIndexBar({ items, trailing }: StickyIndexBarProps) {
  const onPageItems = useMemo(() => items.filter((it) => !it.isExternalLink && !it.href?.startsWith("/")), [items]);
  const [activeId, setActiveId] = useState<string>(onPageItems[0]?.id || "");
  const shouldReduceMotion = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (onPageItems.length === 0) return;
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = onPageItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(onPageItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(onPageItems[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items, onPageItems]);

  useEffect(() => {
    const activeEl = itemRefs.current[activeId];
    if (activeEl && navRef.current) {
      const navContainer = navRef.current;
      const elLeft = activeEl.offsetLeft;
      const elWidth = activeEl.offsetWidth;
      const navWidth = navContainer.offsetWidth;
      navContainer.scrollTo({
        left: elLeft - navWidth / 2 + elWidth / 2,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  }, [activeId, shouldReduceMotion]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const railHeight = navRef.current?.closest(".site-subnav")?.getBoundingClientRect().height ?? 0;
    const yOffset = -(NAV_HEIGHT + railHeight);
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({
      top: y,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
    window.history.pushState(null, "", `#${id}`);
    setActiveId(id);
  };

  return (
    <SubnavRail label="Section chapters and search">
      <nav ref={navRef} aria-label="Section chapters" className="flex items-center gap-5 flex-1 min-w-0 overflow-x-auto no-scrollbar px-0.5">
        {items.map((section, index) => {
          const external = Boolean(section.isExternalLink || section.href?.startsWith("/"));
          const active = !external && activeId === section.id;
          const label = <><span className="font-mono rail-muted">{String(index + 1).padStart(2, "0")}</span><span>{section.label}</span></>;
          return external && section.href ? (
            <Link key={section.id} ref={(element) => { itemRefs.current[section.id] = element; }} href={section.href} className="rail-tab">
              {label}<IconArrowUpRight size={13} className="rail-muted" />
            </Link>
          ) : (
            <a key={section.id} ref={(element) => { itemRefs.current[section.id] = element; }} href={`#${section.id}`} onClick={(event) => scrollToSection(event, section.id)} aria-current={active ? "location" : undefined} className="rail-tab">
              {label}
            </a>
          );
        })}
      </nav>
      {trailing ? <div className="w-full md:w-56 lg:w-64 shrink-0">{trailing}</div> : null}
    </SubnavRail>
  );
}
