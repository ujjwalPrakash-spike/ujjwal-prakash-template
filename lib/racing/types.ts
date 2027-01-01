// CMS-backed motorsport programme, entries, event results and partnership types.
export type RaceStatus = "scheduled" | "completed" | "cancelled";
export type FinishStatus = "finished" | "dnf" | "dns" | "dsq";

export interface RaceResult {
  carNumber: string;
  drivers: string;
  finishStatus: FinishStatus;
  overallPosition?: number;
  classPosition?: number;
  points?: number;
}

export interface RaceEvent {
  id: string;
  name: string;
  series: string;
  round: string;
  venue: string;
  location: string;
  start: string;
  end: string;
  status: RaceStatus;
  image?: string;
  imageAlt?: string;
  detailsUrl?: string;
  results: RaceResult[];
}

export interface RacingProgramme {
  name: string;
  description: string;
  demoMode: boolean;
}

export interface PartnershipOpportunity {
  title: string;
  description: string;
  benefits: string[];
}

export interface Partner {
  name: string;
  category: string;
  logo?: string;
  website?: string;
}

export interface Partnerships {
  headline: string;
  introduction: string;
  email?: string;
  partners: Partner[];
  opportunities: PartnershipOpportunity[];
}
