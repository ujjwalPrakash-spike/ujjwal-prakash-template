// An image-led editorial introduction that replaces the old numerical claims.
import Image from "next/image";
import { WHY_RECRUIT_PANELS } from "@/lib/home/why-recruit";

export function WhyRecruitHorizontalScroll({ className = "" }: { className?: string }) {
  return (
    <section id="specs" className={`bg-paper text-neutral-950 py-20 md:py-32 ${className}`}>
      <div className="mx-auto max-w-[1600px] px-[var(--nav-inset)]">
        <div className="grid md:grid-cols-[1fr_2fr] gap-8 md:gap-20 mb-12 items-start">
          <div className="border-t border-neutral-950/30 pt-4 font-mono text-xs uppercase tracking-widest">
            <span className="inline-block w-2 h-2 bg-accent-signal mr-2" />
            The point of view
          </div>
          <div>
            <h2 className="font-medium tracking-[-0.065em] leading-[0.94] text-[clamp(3rem,7vw,7.5rem)] max-w-[13ch]">
              Racing is more than the race.
            </h2>
            <p className="mt-6 max-w-[46ch] text-neutral-600 text-lg md:text-xl leading-relaxed">
              APEX WORKS is a fictional editorial concept about the things that make motorsport compelling: the design, the people and the pursuit of a better lap.
            </p>
          </div>
        </div>
        <figure className="relative overflow-hidden aspect-[16/8] md:aspect-[16/6] bg-neutral-900">
          <Image src="/media/curated/track/pitlane.webp" alt="A race car standing inside a garage" fill sizes="100vw" className="object-cover" />
        </figure>
        <div className="flex justify-between py-3 font-mono text-[10px] uppercase tracking-widest text-neutral-600 border-b border-neutral-950/20">
          <span>Field notes / The garage</span>
          <span>Trackside study</span>
        </div>
        <div className="grid sm:grid-cols-3 mt-12 md:mt-20 gap-8">
          {WHY_RECRUIT_PANELS.map((panel, i) => (
            <div className="border-t border-neutral-950/20 pt-5" key={panel.id}>
              <div className="font-mono text-xs text-neutral-500 uppercase tracking-widest">0{i + 1} / {panel.category}</div>
              <h3 className="text-2xl md:text-3xl font-medium tracking-tight mt-3">{panel.label}</h3>
              <p className="text-neutral-600 mt-3 max-w-[35ch] leading-relaxed">{panel.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
