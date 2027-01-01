// Direct email link when configured; demo form otherwise.
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";

export function PartnershipEnquiry({ email, demoMode }: { email?: string; demoMode: boolean }) {
  return <section id="enquire" data-nav-surface="light" className="bg-accent-signal text-neutral-950 scroll-mt-[var(--nav-h)]">
    <div className="max-w-[1600px] mx-auto px-[var(--nav-inset)] py-16 md:py-24 grid md:grid-cols-[1.5fr_1fr] gap-8 items-end">
      <h2 className="text-[clamp(2.5rem,6.9vw,7rem)] leading-[0.88] tracking-[-0.075em] font-medium">Let&apos;s talk<br/>partnerships.</h2>
      <div><p className="text-lg max-w-[42ch]">Discuss your brand, objectives and the race programme with the team.</p>
        {email ? <a href={`mailto:${email}?subject=${encodeURIComponent("Partnership enquiry")}`} className="mt-5 inline-flex items-center gap-6 px-6 py-4 bg-neutral-950 text-white hover:bg-neutral-800">Email partnerships <IconArrowUpRight size={19}/></a> : demoMode ? <><Link href="/contact?topic=partnership#contact-form" className="mt-5 inline-flex items-center gap-6 px-6 py-4 bg-neutral-950 text-white hover:bg-neutral-800">Preview enquiry <IconArrowUpRight size={19}/></Link><p className="mt-3 text-sm">Demo only. No message will be sent.</p></> : <p className="mt-5 text-sm font-medium">A partnership contact has not been published yet.</p>}
      </div>
    </div>
  </section>;
}
