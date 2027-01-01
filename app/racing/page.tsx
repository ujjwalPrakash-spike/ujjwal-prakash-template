// Public race calendar and classification archive.
import type { Metadata } from "next";
import { getRacingProgramme, getRaceEvents } from "@/lib/racing/content";
import { RacingHero } from "@/components/features/racing/RacingHero";
import { RaceProgramme } from "@/components/features/racing/RaceProgramme";

export const metadata: Metadata = { title: "Race programme", description: "Explore the racing calendar, upcoming race weekends and results archive." };

export default function RacingPage() {
  const programme = getRacingProgramme();
  const events = getRaceEvents();
  return <main><RacingHero programme={programme} events={events}/><RaceProgramme events={events} demoMode={programme.demoMode}/></main>;
}
