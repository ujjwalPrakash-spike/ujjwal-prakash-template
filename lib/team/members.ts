// Visual car study and role directory for the fictional Apex Works racing concept.

export interface TeamMember {
  id: string;
  name: string;
  department: string;
  role: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export interface CarSpecItem {
  label: string;
  value: string;
  unit?: string;
}

export interface CarData {
  id: string;
  model: string;
  number: string;
  racingClass: string;
  title: string;
  line: string;
  image?: string;
  imageAlt: string;
  specs: CarSpecItem[];
}

export interface DriverHighlight {
  label: string;
  detail: string;
}

export interface DriverData extends TeamMember {
  number: string;
  highlights: DriverHighlight[];
}

const TRACK_MEDIA = "/media/curated/track";
const ENGINEERING_MEDIA = "/media/curated/engineering";

export const PRINCIPALS: TeamMember[] = [
  {
    id: "team-management",
    name: "Team management",
    role: "Programme direction",
    department: "Operations",
    description: "Coordinate the people, priorities and preparation that make a focused race weekend possible.",
    image: `${TRACK_MEDIA}/pitlane.webp`,
    imageAlt: "Rear view of a race car inside a motorsport garage",
  },
  {
    id: "technical-direction",
    name: "Technical direction",
    role: "Vehicle development",
    department: "Engineering",
    description: "Bring the different technical disciplines together around a coherent development programme.",
    image: `${ENGINEERING_MEDIA}/workshop.webp`,
    imageAlt: "Crew standing behind racing tyres inside a garage",
  },
  {
    id: "race-operations",
    name: "Race operations",
    role: "Preparation and execution",
    department: "Trackside",
    description: "Make preparation, communication and pit operations a repeatable part of the race process.",
    image: `${TRACK_MEDIA}/crew.webp`,
    imageAlt: "Motorsport crew members at work",
  },
  {
    id: "creative-direction",
    name: "Creative direction",
    role: "Visual identity and editorial",
    department: "Studio",
    description: "Translate the character of the machines and the circuit into a consistent visual language.",
    image: `${TRACK_MEDIA}/headlights.webp`,
    imageAlt: "Racing car headlight with blue and red reflections",
  },
];

export const RACE_ENGINEERS: TeamMember[] = [
  {
    id: "aerodynamics",
    name: "Aerodynamics",
    role: "Airflow and balance",
    department: "Vehicle performance",
    description: "Investigate how the shape of the car contributes to stability and efficient grip.",
  },
  {
    id: "vehicle-dynamics",
    name: "Vehicle dynamics",
    role: "Setup and mechanical grip",
    department: "Vehicle performance",
    description: "Understand suspension behaviour and the changing interaction between car and circuit.",
  },
  {
    id: "data-analysis",
    name: "Performance analysis",
    role: "Telemetry and timing",
    department: "Data engineering",
    description: "Connect measured patterns with driver observations to support setup decisions.",
  },
  {
    id: "mechanical-preparation",
    name: "Mechanical preparation",
    role: "Assembly and reliability",
    department: "Garage operations",
    description: "Inspect, prepare and maintain the machine so that it performs as intended.",
  },
];

export const CREATIVE_ATELIER: TeamMember[] = [
  {
    id: "photography",
    name: "Photography & film",
    role: "Trackside documentation",
    department: "Editorial",
    description: "Observe the atmosphere, forms and human detail of the racing environment.",
  },
  {
    id: "visual-design",
    name: "Visual design",
    role: "Typography and identity",
    department: "Creative studio",
    description: "Establish a visual system that makes technical culture feel tangible and accessible.",
  },
  {
    id: "objects-kit",
    name: "Objects & kit",
    role: "Apparel and equipment studies",
    department: "Design studio",
    description: "Explore clothing and useful objects influenced by trackside materials and utility.",
  },
];

export const ALL_TEAM_MEMBERS: TeamMember[] = [
  ...PRINCIPALS,
  ...RACE_ENGINEERS,
  ...CREATIVE_ATELIER,
];

export function getTeamSearchText(member: TeamMember): string {
  return `${member.name} ${member.role} ${member.department} ${member.description} ${"number" in member ? member.number : ""}`;
}
