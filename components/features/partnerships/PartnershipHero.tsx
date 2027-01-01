// Commercial introduction with a direct path to opportunities and contact.
import Image from "next/image";
import Link from "next/link";
import { IconArrowDownRight } from "@tabler/icons-react";
import type { Partnerships } from "@/lib/racing/types";

export function PartnershipHero({ data, demoMode }: { data: Partnerships; demoMode: boolean }) {
  return <section className="bg-neutral-950 text-white pt-[calc(var(--nav-h)+3rem)] overflow-hidden">
    <div className="max-w-[1600px] mx-auto px-[var(--nav-inset)] pb-16 grid lg:grid-cols-[1fr_0.9fr] gap-10 items-end">
      <div className="py-8 lg:py-14">
        <p className="font-mono text-xs text-accent-signal uppercase tracking-widest">Commercial partnerships</p>
        <h1 className="text-[clamp(3.4rem,8.1vw,8rem)] leading-[0.85] tracking-[-0.075em] font-medium mt-5">{data.headline}</h1>
        <p className="mt-7 text-lg text-white/70 max-w-[52ch] leading-relaxed">{data.introduction}</p>
        {demoMode && <p className="mt-4 text-xs font-mono text-white/55">Illustrative opportunities · no actual sponsorship offers</p>}
        <Link href="#opportunities" className="mt-9 inline-flex gap-6 items-center bg-accent-signal hover:bg-white transition-colors text-neutral-950 px-5 py-4 font-medium">Explore opportunities <IconArrowDownRight size={20}/></Link>
      </div>
      <figure><div className="relative aspect-[5/4] rounded-xl overflow-hidden"><Image src="/media/curated/track/crew-service.webp" alt="Race crew working together on a car" fill preload sizes="(max-width:1024px) 90vw, 45vw" className="object-cover"/></div>{demoMode && <figcaption className="mt-2 text-xs text-white/50 font-mono">Reference photography</figcaption>}</figure>
    </div>
  </section>;
}
