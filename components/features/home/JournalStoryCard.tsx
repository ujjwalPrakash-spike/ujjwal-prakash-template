// Linked editorial article with an image, headline and factual category.
import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { NewsPost } from "@/lib/news/types";

export function JournalStoryCard({ post, lead = false }: { post: NewsPost; lead?: boolean }) {
  return (
    <article className={lead ? "md:h-full" : undefined}>
      <Link href={`/news/${post.slug}`} className={lead ? "group flex h-full flex-col" : "group block"}>
        <div className={`relative overflow-hidden bg-neutral-200 ${lead ? "aspect-[16/11] md:aspect-auto md:min-h-[320px] md:flex-1" : "aspect-[16/9]"}`}>
          {post.cover && <Image src={post.cover} alt={post.coverAlt ?? ""} fill sizes={lead ? "(min-width: 768px) 55vw, 90vw" : "(min-width: 768px) 35vw, 90vw"} className="object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-[1.045]" />}
        </div>
        <div className="flex justify-between items-start gap-4 mt-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wide text-neutral-950/60 mb-2">{post.category}</p>
            <h3 className={`font-medium leading-[1.06] tracking-[-.045em] ${lead ? "text-[clamp(2.3rem,4.5vw,4.5rem)]" : "text-[clamp(1.45rem,2.3vw,2.1rem)]"}`}>{post.title}</h3>
          </div>
          <span className="grid shrink-0 size-11 border border-neutral-950/30 place-items-center group-hover:bg-neutral-950 group-hover:text-white motion-safe:transition-colors"><IconArrowUpRight size={22} stroke={1.5} /></span>
        </div>
        {lead && <p className="mt-3 max-w-[48ch] text-neutral-950/70 text-base lg:text-lg leading-snug">{post.excerpt}</p>}
      </Link>
    </article>
  );
}
