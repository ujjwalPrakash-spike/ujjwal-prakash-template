// UTC display and race-time helpers, independent of the viewer's local timezone.
import type { RaceEvent } from "./types";

export function raceSeason(event: RaceEvent): string {
  return event.start.slice(0, 4);
}

const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const TIME_FORMAT = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "UTC" });

export function raceDateRange(event: RaceEvent): string {
  const start = DATE_FORMAT.format(new Date(event.start));
  const end = DATE_FORMAT.format(new Date(event.end));
  return start === end ? start : `${start} – ${end}`;
}

export function raceStartTime(event: RaceEvent): string {
  return `${TIME_FORMAT.format(new Date(event.start))} UTC`;
}

export function activeOrNextRace(events: readonly RaceEvent[], now: number): RaceEvent | undefined {
  return events.find((event) => event.status === "scheduled" && Date.parse(event.end) > now);
}

export function countdownParts(target: number, now: number): [number, number, number, number] {
  const seconds = Math.max(0, Math.floor((target - now) / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
}
