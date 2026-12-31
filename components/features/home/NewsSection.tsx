// A compact editorial spread with an illustrated lead story and two supporting stories.
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { NEWS_POSTS } from "@/data/news";
import { JournalStoryCard } from "./JournalStoryCard";

export function NewsSection() {
  const [lead, ...stories] = NEWS_POSTS.filter((post) => post.cover);
  if (!lead) return null;
  return (
    <section data-nav-surface="light" aria-labelledby="news-heading" className="bg-paper text-neutral-950 pb-[clamp(4rem,8vw,8rem)]">
      <div className="mx-auto max-w-[1600px] px-[var(--nav-inset)]">
        <div className="flex flex-wrap justify-between items-end gap-4 border-t border-neutral-950/30 pt-6 mb-8">
          <h2 id="news-heading" className="text-[clamp(3rem,6vw,6rem)] tracking-[-.075em] leading-none font-medium">The journal.</h2>
          <Link href="/news" className="flex items-center gap-3 border-b border-neutral-950 pb-2 font-medium hover:opacity-65">All stories <IconArrowUpRight size={18} /></Link>
        </div>
        <div className="grid md:grid-cols-[1.35fr_1fr] gap-8 lg:gap-[clamp(2rem,5vw,5rem)]">
          <JournalStoryCard post={lead} lead />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-8">
            {stories.slice(0, 2).map((post) => <JournalStoryCard key={post.slug} post={post} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewsSection;
