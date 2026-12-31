// Composes the visual car study and the role directory.
import type { Metadata } from "next";
import { TeamHero, CarSection, TeamPage } from "@/components/features/team";

export const metadata: Metadata = {
  title: "Team & Roster",
  description:
    "An editorial concept roster of driving, engineering, operations and creative disciplines in motorsport.",
  openGraph: {
    title: "Team & Roster | APEX.WORKS",
    description: "Explore the roles and disciplines behind the Apex Works motorsport concept.",
  },
};

export default function TeamRoute() {
  return (
    <main className="relative w-full bg-neutral-950 text-white selection:bg-accent-signal selection:text-neutral-950">
      <TeamHero />
      <CarSection />
      <TeamPage />
    </main>
  );
}
