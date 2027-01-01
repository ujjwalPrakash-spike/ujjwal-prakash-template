// Calendar entry with the event's edited status, dates and official link.
import Image from "next/image";
import { IconArrowUpRight } from "@tabler/icons-react";
import { raceDateRange } from "@/lib/racing/dates";
import type { RaceEvent } from "@/lib/racing/types";

const STATUS = { scheduled: "Scheduled", completed: "Completed", cancelled: "Cancelled" };

export function RaceEventCard({ event }: { event: RaceEvent }) {
  return (
    <article className="grid sm:grid-cols-[minmax(120px,0.42fr)_1fr] lg:grid-cols-[minmax(145px,0.34fr)_1fr_auto] gap-5 lg:gap-9 py-6 border-b border-neutral-950/15 items-center">
      <div className="relative aspect-[16/10] bg-neutral-950/5 rounded-lg overflow-hidden">
        {event.image ? <Image src={event.image} alt={event.imageAlt ?? ""} fill sizes="(max-width: 640px) 90vw, 270px" className="object-cover" /> : <div className="grid h-full place-items-center font-mono text-lg text-neutral-500">Round {event.round}</div>}
      </div>
      <div>
        <p className="font-mono text-xs text-neutral-500 uppercase tracking-wide">Round {event.round} / {event.series}</p>
        <h3 className="mt-2 text-[clamp(1.5rem,3vw,2.5rem)] leading-tight font-medium tracking-[-0.05em]">{event.name}</h3>
        <p className="mt-1.5 text-neutral-600">{event.venue} · {event.location}</p>
      </div>
      <div className="sm:col-start-2 lg:col-start-auto lg:text-right">
        <p className="font-mono text-xs text-neutral-600 uppercase"><span className={`inline-block size-2 rounded-full mr-2 ${event.status === "scheduled" ? "bg-lime-600" : "bg-neutral-400"}`}/>{STATUS[event.status]}</p>
        <p className="mt-2 text-sm font-medium">{raceDateRange(event)}</p>
        {event.detailsUrl && <a href={event.detailsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 underline text-sm">Official event <IconArrowUpRight size={15}/></a>}
      </div>
    </article>
  );
}
