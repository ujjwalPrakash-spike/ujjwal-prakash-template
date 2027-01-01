// Displays approved sponsor identities, without invented endorsements.
import Image from "next/image";
import type { Partner } from "@/lib/racing/types";

export function PartnerGrid({ partners }: { partners: Partner[] }) {
  return <section className="bg-paper text-neutral-950">
    <div className="max-w-[1600px] mx-auto px-[var(--nav-inset)] pb-16 md:pb-24">
      <h2 className="border-t border-neutral-950/20 pt-10 text-3xl md:text-5xl tracking-[-0.055em] font-medium">Our partners.</h2>
      {partners.length ? <div className="grid grid-cols-2 lg:grid-cols-4 mt-8 border-t border-l border-neutral-950/15">{partners.map((partner, index) => {
        const identity = <><div className="relative h-16 w-full">{partner.logo ? <Image src={partner.logo} alt={partner.name} fill sizes="200px" className="object-contain object-left"/> : <span className="text-2xl font-medium leading-tight">{partner.name}</span>}</div><p className="mt-5 text-xs uppercase font-mono text-neutral-600">{partner.category}</p></>;
        return <div key={`${partner.name}-${index}`} className="border-r border-b border-neutral-950/15 p-5 md:p-8">{partner.website ? <a href={partner.website} target="_blank" rel="noopener noreferrer" className="block hover:opacity-70">{identity}</a> : identity}</div>;
      })}</div> : <p className="mt-5 text-neutral-600">Partner line-up to be announced.</p>}
    </div>
  </section>;
}
