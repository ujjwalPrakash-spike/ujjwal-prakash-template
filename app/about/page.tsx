// Server component composing the complete /about route for Apex Works.

import type { Metadata } from "next";
import { AboutHero } from "@/components/features/about/AboutHero";
import { StickyIndexBar } from "@/components/shared/layout/StickyIndexBar";
import { AcademicsSection } from "@/components/features/about/AcademicsSection";
import { ResearchSection } from "@/components/features/about/ResearchSection";
import { AlumniSection } from "@/components/features/about/AlumniSection";
import { FacultySection } from "@/components/features/about/FacultySection";
import { CampusLifeSection } from "@/components/features/about/CampusLifeSection";
import { ABOUT_HERO_CONTENT, ABOUT_INTRO_CONTENT, ABOUT_SECTIONS } from "@/lib/about/content";

export const metadata: Metadata = {
  title: "About",
  description: ABOUT_HERO_CONTENT.subcopy,
  openGraph: {
    title: "About | APEX WORKS",
    description: ABOUT_HERO_CONTENT.subcopy,
    images: [{ url: ABOUT_INTRO_CONTENT.image.src, width: 1000, height: 750, alt: ABOUT_INTRO_CONTENT.image.alt }],
  },
};

export default function AboutPage() {
  return (
    <main className="relative w-full bg-paper text-neutral-950 selection:bg-accent-signal selection:text-neutral-950">
      <AboutHero />
      <StickyIndexBar items={ABOUT_SECTIONS} />
      <AcademicsSection />
      <ResearchSection />
      <AlumniSection />
      <FacultySection />
      <CampusLifeSection />
    </main>
  );
}
