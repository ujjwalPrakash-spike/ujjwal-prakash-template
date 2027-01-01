// Public sponsorship opportunities, partner roster and enquiry channel.
import type { Metadata } from "next";
import { getPartnerships, getRacingProgramme } from "@/lib/racing/content";
import { PartnershipHero } from "@/components/features/partnerships/PartnershipHero";
import { PartnershipOpportunities } from "@/components/features/partnerships/PartnershipOpportunities";
import { PartnerGrid } from "@/components/features/partnerships/PartnerGrid";
import { PartnershipEnquiry } from "@/components/features/partnerships/PartnershipEnquiry";

export const metadata: Metadata = { title: "Partnerships", description: "Explore commercial and technical partnership opportunities with the racing programme." };

export default function PartnershipsPage() {
  const data = getPartnerships();
  const { demoMode } = getRacingProgramme();
  return <main><PartnershipHero data={data} demoMode={demoMode}/><PartnershipOpportunities opportunities={data.opportunities}/><PartnerGrid partners={data.partners}/><PartnershipEnquiry email={data.email} demoMode={demoMode}/></main>;
}
