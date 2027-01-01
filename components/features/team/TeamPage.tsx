"use client";

// Searchable directory of the disciplines represented in the Apex Works concept.

import { DirectoryProvider, useDirectory } from "@/components/directory/DirectoryProvider";
import { SearchInput } from "@/components/shared/ui/SearchInput";
import { StickyIndexBar } from "@/components/shared/layout/StickyIndexBar";
import { Section } from "@/components/shared/layout/Section";
import { ChapterHeader } from "@/components/shared/layout/ChapterHeader";
import { EmptyResults } from "@/components/directory/EmptyResults";
import {
  PRINCIPALS,
  RACE_ENGINEERS,
  CREATIVE_ATELIER,
  ALL_TEAM_MEMBERS,
  getTeamSearchText,
  type TeamMember,
  type DriverData,
} from "@/lib/team/members";
import { TEAM_SECTIONS } from "@/lib/team/sections";
import { DriversSection } from "./DriversSection";
import { TeamRoleCard } from "./TeamRoleCard";
import { TeamRoleList } from "./TeamRoleList";

function TeamDirectorySections({ drivers, demoMode }: { drivers: DriverData[]; demoMode: boolean }) {
  const { query, setQuery, filterList, resultCount, isSearching } = useDirectory<TeamMember>();

  const principals = filterList(PRINCIPALS);
  const engineers = filterList(RACE_ENGINEERS);
  const creative = filterList(CREATIVE_ATELIER);
  const indexItems = TEAM_SECTIONS.map((section) => ({
    id: section.id,
    label: section.title,
  }));

  return (
    <>
      <StickyIndexBar
        items={indexItems}
        trailing={
          <SearchInput
            value={query}
            onChange={setQuery}
            resultCount={resultCount}
            tone="rail"
            id="team-directory-search"
            ariaControls="team-directory-results"
          />
        }
      />

      <div id="team-directory-results">
        <DriversSection drivers={drivers} demoMode={demoMode} />

        {isSearching && resultCount === 0 ? (
          <Section surface="dark">
            <EmptyResults
              message={`No roles matching "${query}"`}
              onClear={() => setQuery("")}
            />
          </Section>
        ) : null}

        <Section id="principals" surface="light">
          <ChapterHeader
            index="02"
            title="Team direction"
            count={`${principals.length} roles`}
            tone="light"
          />
          {principals.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
              {principals.map((principal) => (
                <TeamRoleCard key={principal.id} member={principal} />
              ))}
            </div>
          ) : (
            <EmptyResults message="No match in this section." />
          )}
        </Section>

        <Section id="engineering" surface="dark">
          <ChapterHeader
            index="03"
            title="Engineering"
            count={`${engineers.length} roles`}
            tone="dark"
          />
          {engineers.length > 0 ? (
            <TeamRoleList items={engineers} tone="dark" />
          ) : (
            <EmptyResults message="No match in this section." />
          )}
        </Section>

        <Section id="creative" surface="light">
          <ChapterHeader
            index="04"
            title="Creative studio"
            count={`${creative.length} roles`}
            tone="light"
          />
          {creative.length > 0 ? (
            <TeamRoleList items={creative} tone="light" />
          ) : (
            <EmptyResults message="No match in this section." />
          )}
        </Section>
      </div>
    </>
  );
}

export function TeamPage({ drivers, demoMode }: { drivers: DriverData[]; demoMode: boolean }) {
  return (
    <DirectoryProvider items={[...drivers, ...ALL_TEAM_MEMBERS]} getSearchText={getTeamSearchText}>
      <TeamDirectorySections drivers={drivers} demoMode={demoMode} />
    </DirectoryProvider>
  );
}

export default TeamPage;
