// Image-led card introducing a role without representing it as a named person.

import { ImageSlot } from "@/components/shared/ui/ImageSlot";
import type { TeamMember } from "@/lib/team/members";

interface TeamRoleCardProps {
  member: TeamMember;
}

export function TeamRoleCard({ member }: TeamRoleCardProps) {
  return (
    <article className="flex flex-col gap-4">
      <ImageSlot
        src={member.image}
        alt={member.imageAlt ?? ""}
        aspectRatio="4:5"
        border={false}
        tone="light"
        sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 25vw"
      />
      <div>
        <p className="font-mono text-xs uppercase tracking-wide text-neutral-500 mb-2">
          {member.department}
        </p>
        <h3 className="font-medium text-xl tracking-tight">{member.name}</h3>
        <p className="text-sm leading-relaxed text-neutral-600 mt-2">{member.description}</p>
      </div>
    </article>
  );
}
