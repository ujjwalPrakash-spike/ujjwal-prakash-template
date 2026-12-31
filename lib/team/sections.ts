// Section definitions for the team concept directory.

export interface TeamSection {
  id: string;
  title: string;
  subtitle?: string;
}

export const TEAM_SECTIONS: TeamSection[] = [
  {
    id: "drivers",
    title: "Driving programme",
    subtitle: "Racecraft, consistency and clear vehicle feedback.",
  },
  {
    id: "principals",
    title: "Team direction",
    subtitle: "The disciplines that coordinate the whole race programme.",
  },
  {
    id: "engineering",
    title: "Engineering",
    subtitle: "The detailed work that shapes a reliable machine.",
  },
  {
    id: "creative",
    title: "Creative studio",
    subtitle: "Editorial, photography and a considered visual identity.",
  },
];
