// Journal index route and its metadata.
import type { Metadata } from "next";
import { NewsPage } from "@/components/features/news/NewsPage";
import { NEWS_CONFIG } from "@/lib/news/config";

export const metadata: Metadata = {
  title: "Journal | APEX.WORKS",
  description: NEWS_CONFIG.intro,
  openGraph: {
    title: "Journal | APEX.WORKS",
    description: NEWS_CONFIG.intro,
  },
};

export default function NewsRoute() {
  return (
    <main className="relative w-full bg-neutral-950 text-white selection:bg-accent-signal selection:text-neutral-950">
      <NewsPage />
    </main>
  );
}
