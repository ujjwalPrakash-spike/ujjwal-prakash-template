// Editorial site footer with consistent identity and route links.
"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { IconArrowUpRight } from "@tabler/icons-react";
import { LogoBadge } from "./LogoBadge";
import { BackToTop } from "./BackToTop";
import { FOOTER_COLUMNS } from "@/lib/site/footer";

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: footerRef, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["25%", "0%"]);

  return (
    <footer data-nav-surface="dark" ref={footerRef} className="bg-neutral-950 text-white relative overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-[var(--nav-inset)] pt-16 md:pt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-14 border-b border-white/20">
          <div>
            <p className="text-accent-signal font-mono text-xs tracking-widest uppercase mb-5">APEX WORKS / Get in touch</p>
            <Link href="/contact" className="group inline-flex items-end gap-3 md:gap-6 text-[clamp(3rem,8vw,8rem)] leading-[0.9] font-medium tracking-[-0.065em] hover:text-accent-signal transition-colors">
              Let’s talk.<IconArrowUpRight className="w-10 h-10 md:w-20 md:h-20 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" stroke={1.4} />
            </Link>
          </div>
          <p className="max-w-[32ch] text-white/55 leading-relaxed">An independent fictional editorial concept about motorsport, industrial design and trackside culture.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12">
          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-mono text-xs uppercase tracking-widest text-white/45 mb-4">{column.title}</h2>
              <ul className="space-y-3">
                {column.links.map((link) => <li key={link.href}><Link href={link.href} className="inline-flex text-white/85 hover:text-accent-signal transition-colors">{link.label}</Link></li>)}
              </ul>
            </nav>
          ))}
          <div className="flex justify-end items-end"><BackToTop /></div>
        </div>
        <div className="flex items-center justify-between gap-3 py-6 border-t border-white/15">
          <LogoBadge size="footer" />
          <span className="text-white/50 font-mono text-[10px] uppercase tracking-wide">Concept website · 2026</span>
        </div>
        <div className="overflow-hidden -mb-[3vw] select-none" aria-hidden="true">
          <motion.div style={{ y: reduceMotion ? "0%" : y }} className="font-medium tracking-[-0.095em] leading-[0.78] text-[18vw] whitespace-nowrap text-white/[0.075]">APEX WORKS</motion.div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
