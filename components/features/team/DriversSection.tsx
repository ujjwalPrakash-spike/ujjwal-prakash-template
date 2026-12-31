"use client";

// Driving programme filtered through the same directory search as the other roles.

import { ChapterHeader } from "@/components/shared/layout/ChapterHeader";
import { DRIVERS_DATA, getTeamSearchText, type TeamMember } from "@/lib/team/members";
import { useDirectory } from "@/components/directory/DirectoryProvider";
import { TOKENS } from "@/lib/tokens";
import { DriverRoleProfile } from "./DriverRoleProfile";

export function DriversSection() {
  const { query, isSearching } = useDirectory<TeamMember>();
  const searchTerm = query.toLowerCase().trim();
  const displayedDrivers = searchTerm
    ? DRIVERS_DATA.filter((driver) => getTeamSearchText(driver).toLowerCase().includes(searchTerm))
    : DRIVERS_DATA;

  if (isSearching && displayedDrivers.length === 0) {
    return null;
  }

  const driversCount = `${displayedDrivers.length} ${displayedDrivers.length === 1 ? "role" : "roles"}`;

  return (
    <section
      id="drivers"
      aria-label="Driving programme"
      className="relative w-full bg-paper text-neutral-950 overflow-hidden"
      style={{
        paddingInline: TOKENS.paddingInline,
        paddingTop: "clamp(80px, 12vh, 140px)",
        paddingBottom: "clamp(80px, 12vh, 140px)",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <ChapterHeader
          index="01"
          title="Driving programme"
          count={driversCount}
          tone="light"
        />
        <div className="flex flex-col" style={{ gap: "clamp(80px, 14vh, 160px)" }}>
          {displayedDrivers.map((driver, index) => (
            <DriverRoleProfile key={driver.id} driver={driver} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default DriversSection;
