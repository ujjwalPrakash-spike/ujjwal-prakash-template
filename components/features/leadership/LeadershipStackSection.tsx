// Scroll-linked archive cards connecting the homepage to the core site routes.
import { LEADERSHIP_SECTION_DATA } from "@/lib/home/leadership";
import { LeadershipCard } from "./LeadershipCard";

export function LeadershipStackSection() {
  const { heading, subheading, cards } =
    LEADERSHIP_SECTION_DATA;

  return (
    <section data-nav-surface="light" aria-labelledby="archive-heading" className="relative isolate w-full bg-paper px-[var(--nav-inset)] pt-[clamp(3.5rem,8vw,8rem)] pb-12 md:pb-20 text-black">
      <div className="mx-auto mb-10 max-w-[1600px] grid gap-5 lg:grid-cols-[1.3fr_.7fr] lg:items-end lg:gap-14">
        <h2 id="archive-heading" className="font-medium tracking-[-0.06em] text-neutral-950 text-[clamp(3rem,7vw,7rem)] leading-[0.95]">
          {heading}
        </h2>
        <p className="max-w-[38ch] text-lg text-neutral-600 lg:text-xl leading-snug">
          {subheading}
        </p>
      </div>

      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 md:gap-8">
        {cards.map((card, index) => (
          <LeadershipCard
            key={card.id}
            card={card}
            index={index}
            totalCards={cards.length}
          />
        ))}
      </div>
    </section>
  );
}

export default LeadershipStackSection;
