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
  title: string;
  line: string;
  image: string;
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

export const CAR_DATA: CarData = {
  title: "GT3",
  line: "A visual study of the modern GT3 race car: broad tyres, sculpted bodywork and a purposeful aerodynamic platform.",
  image: `${TRACK_MEDIA}/gt-profile.webp`,
  imageAlt: "Side profile of a Mercedes-AMG GT3 race car",
  specs: [
    { label: "CLASS", value: "GT3" },
    { label: "DISCIPLINE", value: "Endurance" },
    { label: "FORM", value: "Aero" },
    { label: "SETUP", value: "Balance" },
    { label: "PRIORITY", value: "Consistency" },
  ],
};

export const DRIVERS_DATA: DriverData[] = [
  {
    id: "race-driver",
    number: "01",
    name: "Race driver",
    department: "On-track programme",
    role: "Racecraft, pace and consistency",
    description:
      "The race driver's task is to connect the preparation in the garage to what happens on circuit. In endurance racing, managing traffic, conditions and workload across a stint is as important as peak pace.",
    image: `${TRACK_MEDIA}/driver.webp`,
    imageAlt: "A racing driver adjusting their helmet",
    highlights: [
      { label: "Focus", detail: "Repeatable pace" },
      { label: "Method", detail: "Racecraft and judgement" },
      { label: "Interface", detail: "Driver and race engineer" },
    ],
  },
  {
    id: "development-driver",
    number: "02",
    name: "Development driver",
    department: "Technical programme",
    role: "Vehicle feedback and evaluation",
    description:
      "A development driver builds a clear picture of the car, articulates changes in its behaviour and works with engineers to evaluate the next adjustment. The emphasis is on observation, clarity and purposeful repetition.",
    image: `${TRACK_MEDIA}/driver-gloves.webp`,
    imageAlt: "Gloved hands and racing suit detail",
    highlights: [
      { label: "Focus", detail: "Vehicle behaviour" },
      { label: "Method", detail: "Structured feedback" },
      { label: "Interface", detail: "Track and engineering" },
    ],
  },
];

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
    imageAlt: "Sculpted race car bodywork and headlights",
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
  ...DRIVERS_DATA,
  ...PRINCIPALS,
  ...RACE_ENGINEERS,
  ...CREATIVE_ATELIER,
];

export function getTeamSearchText(member: TeamMember): string {
  return `${member.name} ${member.role} ${member.department} ${member.description}`;
}
