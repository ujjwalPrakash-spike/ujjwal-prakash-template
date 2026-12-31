// Homepage: cinematic masthead, scroll-linked archive, frame dossier and journal.
import { getHeroScenes, getFrameStudies } from "@/lib/media/local-films";
import { HeroSection } from "@/components/features/home/HeroSection";
import { LeadershipStackSection } from "@/components/features/leadership/LeadershipStackSection";
import { FrameDossier } from "@/components/features/home/FrameDossier";
import { NewsSection } from "@/components/features/home/NewsSection";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full bg-paper text-black selection:bg-accent-signal selection:text-black">
      <HeroSection scenes={getHeroScenes()} />
      <LeadershipStackSection />
      <FrameDossier studies={getFrameStudies()} />
      <NewsSection />
    </main>
  );
}
