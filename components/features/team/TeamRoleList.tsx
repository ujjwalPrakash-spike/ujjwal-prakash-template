// Shared typographic directory rows for engineering and creative role groups.

import { RowList, type RowColumn } from "@/components/directory/RowList";
import type { TeamMember } from "@/lib/team/members";
import type { Surface } from "@/lib/tokens";

interface TeamRoleListProps {
  items: TeamMember[];
  tone: Surface;
}

export function TeamRoleList({ items, tone }: TeamRoleListProps) {
  const dark = tone === "dark";
  const primary = dark ? "text-white" : "text-neutral-950";
  const secondary = dark ? "text-white/55" : "text-neutral-500";
  const columns: RowColumn<TeamMember>[] = [
    {
      key: "name",
      className: "md:col-span-4",
      render: (member) => (
        <div>
          <span className={`block text-base font-medium ${primary}`}>{member.name}</span>
          <span className={`block text-xs font-mono mt-1 ${secondary}`}>{member.role}</span>
        </div>
      ),
    },
    {
      key: "department",
      className: `md:col-span-3 text-sm ${secondary}`,
      render: (member) => member.department,
    },
    {
      key: "description",
      className: `md:col-span-5 text-sm leading-relaxed ${secondary}`,
      render: (member) => member.description,
    },
  ];

  return <RowList items={items} tone={tone} columns={columns} />;
}
