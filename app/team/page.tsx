// Composes the CMS-backed racing entries and driver line-up.
import type { Metadata } from "next";
import { TeamHero, CarSection, TeamPage } from "@/components/features/team";
import { getRacingProgramme, getTeamCars, getTeamDrivers } from "@/lib/racing/content";

export const metadata: Metadata = { title: "Team & Roster", description: "Explore the race cars, driver line-up and people behind the programme." };

export default function TeamRoute() {
  const { demoMode } = getRacingProgramme();
  const cars = getTeamCars();
  const drivers = getTeamDrivers();
  return (
    <main className="relative w-full bg-neutral-950 text-white selection:bg-accent-signal selection:text-neutral-950">
      <TeamHero carCount={cars.length} driverCount={drivers.length} demoMode={demoMode} />
      <div id="cars" className="scroll-mt-24">
        {cars.length ? cars.map((car) => <CarSection key={car.id} car={car} demoMode={demoMode} />) : <p className="max-w-[1600px] px-[var(--nav-inset)] mx-auto py-20 text-white/60">Race entries have not been published yet.</p>}
      </div>
      <TeamPage drivers={drivers} demoMode={demoMode} />
    </main>
  );
}
