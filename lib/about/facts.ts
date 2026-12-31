// Headline facts describing the Apex Works editorial concept.

export interface FactItem {
  value: string;
  label: string;
  source?: string;
  countUp?: boolean;
}

export const ABOUT_FACTS: FactItem[] = [
  { value: "GT", label: "Racing inspiration" },
  { value: "01", label: "Shared philosophy" },
  { value: "24H", label: "Endurance mindset" },
  { value: "360°", label: "Track to workshop" },
];
