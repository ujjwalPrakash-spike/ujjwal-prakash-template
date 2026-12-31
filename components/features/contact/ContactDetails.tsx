// Photographic context and transparent demo-status information.
import Image from "next/image";

export function ContactDetails() {
  return (
    <aside className="w-full flex flex-col gap-6 lg:sticky lg:top-24">
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
        <Image src="/media/curated/engineering/workshop.webp" alt="Mechanics working in a motorsport garage" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
      </div>
      <p className="font-mono text-xs text-accent-signal uppercase tracking-widest">A concept, not a real company</p>
      <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.04em]">Start with the idea.</h2>
      <p className="text-white/65 leading-relaxed">Try the contact experience with sample details. The form validates your brief locally and demonstrates a confirmation state; no message is sent to an external service.</p>
    </aside>
  );
}
