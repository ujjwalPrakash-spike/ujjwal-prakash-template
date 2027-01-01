// Race entry showcase, using editable car photos and specifications.
import Image from "next/image";
import type { CarData } from "@/lib/team/members";
import { RevealTitleLine } from "@/components/shared/motion/Reveal";

export function CarSection({ car, demoMode }: { car: CarData; demoMode: boolean }) {
  return (
    <article id={`car-${car.id}`} className="mx-auto max-w-[1600px] px-[var(--nav-inset)] py-16 md:py-24 border-t border-white/15 scroll-mt-24">
      <div className="flex items-center justify-between gap-4 font-mono uppercase text-xs tracking-wider text-white/60">
        <span>Race entry / #{car.number}</span><span>{car.racingClass}</span>
      </div>
      <div className="mt-8 grid items-end gap-8 md:grid-cols-[0.75fr_1.25fr]">
        <div>
          <h2 className="text-[clamp(3.2rem,9vw,9rem)] leading-[0.85] tracking-[-0.075em] font-medium break-words"><RevealTitleLine>{car.title}</RevealTitleLine></h2>
          <h3 className="mt-5 text-2xl tracking-tight">{car.model}</h3>
          <p className="mt-4 max-w-[44ch] leading-relaxed text-white/65">{car.line}</p>
        </div>
        <figure className="relative">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-image,1.25rem)] bg-white/5">
            {car.image ? <Image src={car.image} alt={car.imageAlt} fill sizes="(max-width: 768px) 90vw, 55vw" className="object-cover" /> : <div className="grid h-full place-items-center text-sm text-white/50">Car photography pending</div>}
          </div>
          {demoMode && car.image && <figcaption className="mt-2 text-xs text-white/50 font-mono">Reference photography</figcaption>}
        </figure>
      </div>
      {car.specs.length > 0 && <dl className="mt-10 grid grid-cols-2 md:grid-cols-4 border-y border-white/15">
        {car.specs.map((spec, index) => <div key={`${spec.label}-${index}`} className="py-5 pr-4">
          <dt className="text-xs font-mono uppercase text-white/50">{spec.label}</dt>
          <dd className="mt-2 text-2xl tracking-tight">{spec.value} {spec.unit}</dd>
        </div>)}
      </dl>}
    </article>
  );
}
