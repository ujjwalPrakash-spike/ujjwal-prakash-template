// Race classification; non-finishers never display a finishing position.
import type { RaceEvent } from "@/lib/racing/types";
import { raceDateRange } from "@/lib/racing/dates";

const FINISH_LABEL = { finished: "Finished", dnf: "DNF", dns: "DNS", dsq: "DSQ" };

export function ResultTable({ event }: { event: RaceEvent }) {
  return (
    <article className="border-t border-white/20 pt-7 pb-10">
      <div className="flex items-baseline flex-wrap justify-between gap-2">
        <h3 className="text-2xl md:text-3xl font-medium tracking-tight">{event.name}</h3>
        <p className="font-mono text-xs uppercase text-white/55">{raceDateRange(event)}</p>
      </div>
      <p className="mt-2 text-sm text-white/55">{event.venue} · {event.series}</p>
      {event.results.length === 0 ? <p className="mt-6 text-white/60">Classification not yet published.</p> : <div className="overflow-x-auto mt-6">
        <table className="w-full min-w-[590px] text-left border-collapse text-sm">
          <caption className="sr-only">Race classification for {event.name}</caption>
          <thead className="font-mono text-xs uppercase text-white/55"><tr className="border-b border-white/20">{["Car", "Drivers", "Overall", "Class", "Status", "Points"].map((label) => <th key={label} scope="col" className="pb-3 pr-4 font-normal">{label}</th>)}</tr></thead>
          <tbody>{event.results.map((result, index) => <tr key={`${result.carNumber}-${index}`} className="border-b border-white/10">
            <th scope="row" className="py-4 pr-4 text-accent-signal font-mono">#{result.carNumber}</th>
            <td className="py-4 pr-4">{result.drivers}</td>
            <td className="py-4 pr-4 font-mono">{result.overallPosition ?? "—"}</td>
            <td className="py-4 pr-4 font-mono">{result.classPosition ?? "—"}</td>
            <td className="py-4 pr-4">{FINISH_LABEL[result.finishStatus]}</td>
            <td className="py-4 pr-4 font-mono">{result.points ?? "—"}</td>
          </tr>)}</tbody>
        </table>
      </div>}
    </article>
  );
}
