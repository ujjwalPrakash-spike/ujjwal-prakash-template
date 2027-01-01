// Available sponsorship packages and their editable benefits.
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { PartnershipOpportunity } from "@/lib/racing/types";

export function PartnershipOpportunities({ opportunities }: { opportunities: PartnershipOpportunity[] }) {
  return <section id="opportunities" className="bg-paper text-neutral-950 scroll-mt-[var(--nav-h)]">
    <div className="max-w-[1600px] mx-auto px-[var(--nav-inset)] py-16 md:py-24">
      <h2 className="text-[clamp(3rem,7vw,6.5rem)] leading-none tracking-[-0.07em] font-medium mb-10">Ways to partner.</h2>
      {opportunities.length ? opportunities.map((opportunity, index) => <article key={`${opportunity.title}-${index}`} className="grid md:grid-cols-[1fr_1fr] gap-6 md:gap-12 border-t border-neutral-950/20 py-9">
        <div><h3 className="text-3xl md:text-4xl tracking-[-0.05em] font-medium">{opportunity.title}</h3><p className="mt-3 text-neutral-600 max-w-[54ch] leading-relaxed">{opportunity.description}</p><Link href="#enquire" className="mt-5 inline-flex gap-2 items-center text-sm font-medium border-b border-neutral-950 pb-1">Discuss this opportunity <IconArrowUpRight size={16}/></Link></div>
        <ul className="divide-y divide-neutral-950/10">{opportunity.benefits.map((benefit, i) => <li key={i} className="py-3 pl-5 relative before:absolute before:left-0 before:top-5 before:size-1.5 before:bg-neutral-950 before:rotate-45">{benefit}</li>)}</ul>
      </article>) : <p className="border-t border-neutral-950/20 pt-6 text-neutral-600">Partnership opportunities have not been published yet.</p>}
    </div>
  </section>;
}
