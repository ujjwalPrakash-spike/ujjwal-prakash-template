// Persistent oversized editorial masthead anchoring the changing film sequence.
import Link from "next/link";
import { IconArrowDownRight } from "@tabler/icons-react";

export function HeroContent() {
  return (
    <div className="hero-masthead relative flex flex-col items-start">
      <p className="font-mono uppercase text-[11px] sm:text-xs tracking-[0.15em] text-white/75 mb-5">Independent motorsport editorial</p>
      <h1 className="font-medium text-[clamp(4.6rem,11.5vw,12.8rem)] leading-[0.78] tracking-[-0.085em] text-white">
        Form<br />follows<br /><span className="text-accent-signal">speed.</span>
      </h1>
      <div className="mt-8 flex flex-col gap-5">
        <p className="text-base lg:text-lg leading-snug max-w-[27ch] text-white/80">The craft behind the car. The people behind the race.</p>
        <Link href="#frame-study" className="inline-flex self-start items-center gap-4 border-b border-accent-signal pb-2 text-sm font-medium text-accent-signal hover:text-white transition-colors">
          Explore the frame dossier <IconArrowDownRight size={18} stroke={1.6} />
        </Link>
      </div>
    </div>
  );
}
