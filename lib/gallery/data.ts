// Curated motorsport visual studies composed from project media; no fabricated event photography.
import type { GalleryEvent } from "./types";

const TRACK_MEDIA = "/media/curated/track";
const EDITION_DATE = "2026-12-31";

export const GALLERY_EVENTS: GalleryEvent[] = [
  {
    slug: "track-in-motion",
    title: "The track in motion",
    series: "Track & Motion",
    date: EDITION_DATE,
    location: "Motion study",
    cover: `${TRACK_MEDIA}/race-corner.webp`,
    coverAlt: "Two racing cars approaching a coloured circuit kerb",
    summary:
      "A short study of atmosphere and velocity, from the openness of a circuit to the fleeting shapes that cut through it.",
    videos: ["track-motion"],
    photos: [
      {
        src: `${TRACK_MEDIA}/race-corner.webp`,
        width: 1000,
        height: 750,
        alt: "Two racing cars approaching a corner at a circuit",
        caption: "Motion / the corner",
      },
      {
        src: `${TRACK_MEDIA}/race-speed.webp`,
        width: 1000,
        height: 667,
        alt: "Orange and black race car captured in a panning photograph",
        caption: "Rhythm / the passing car",
      },
    ],
  },
  {
    slug: "between-laps",
    title: "Between laps",
    series: "People & Practice",
    date: EDITION_DATE,
    location: "Paddock study",
    videos: ["driver-preparation", "pit-crew"],
    cover: `${TRACK_MEDIA}/pitlane.webp`,
    coverAlt: "Rear of a racing car in a pit garage",
    summary:
      "The quieter moments behind the spectacle: checking the car, working through a routine and preparing for the next session.",
    photos: [
      {
        src: `${TRACK_MEDIA}/pitlane.webp`,
        width: 1000,
        height: 667,
        alt: "Rear of a racing car in a pit garage",
        caption: "Paddock / the garage",
      },
      {
        src: `${TRACK_MEDIA}/gt-profile.webp`,
        width: 1200,
        height: 1600,
        alt: "Overhead view of a Porsche racing car and crew in a pit lane",
        caption: "Paddock / from above",
      },
      {
        src: `${TRACK_MEDIA}/crew.webp`,
        width: 667,
        height: 1000,
        alt: "Mechanics working on a racing car",
        caption: "Preparation / crew at work",
      },
      {
        src: `${TRACK_MEDIA}/driver.webp`,
        width: 667,
        height: 1000,
        alt: "Helmeted racing driver seated in the cockpit",
        caption: "Routine / before the session",
      },
      {
        src: `${TRACK_MEDIA}/driver-gloves.webp`,
        width: 667,
        height: 1000,
        alt: "Close-up of a driver's hands resting near racing gloves",
        caption: "Detail / the driver's kit",
      },
    ],
  },
  {
    slug: "machine-in-profile",
    title: "The machine in detail",
    series: "Machine & Form",
    date: EDITION_DATE,
    location: "Form study",
    cover: "/media/curated/engineering/machining.webp",
    coverAlt: "Milling cutter working on a metal component",
    summary:
      "Away from the circuit, performance begins with materials, precise machining, and the work inside the garage.",
    videos: ["pitstop-detail"],
    photos: [
      {
        src: "/media/curated/engineering/machining.webp",
        width: 1000,
        height: 920,
        alt: "Milling cutter working on a metal component",
        caption: "Process / machining",
      },
      {
        src: "/media/curated/engineering/components.webp",
        width: 1000,
        height: 667,
        alt: "Close-up of precision-machined metal parts",
        caption: "Form / precision",
      },
      {
        src: "/media/curated/engineering/workshop.webp",
        width: 1000,
        height: 667,
        alt: "Garage crew and a row of racing tyres",
        caption: "Assembly / the workshop",
      },
    ],
  },
  {
    slug: "last-light",
    title: "The last light",
    series: "Track & Motion",
    date: EDITION_DATE,
    location: "Light study",
    cover: `${TRACK_MEDIA}/night-race.webp`,
    coverAlt: "Blue vintage race car on a dark circuit",
    summary:
      "When the light changes, speed is read through colour, shadow and the beams of the cars themselves.",
    photos: [
      {
        src: `${TRACK_MEDIA}/night-race.webp`,
        width: 1600,
        height: 900,
        alt: "Blue vintage race car illuminated against a dark circuit",
        caption: "Atmosphere / after dark",
      },
      {
        src: `${TRACK_MEDIA}/headlights.webp`,
        width: 900,
        height: 1600,
        alt: "Illuminated racing car headlight with blue and red reflections",
        caption: "Contrast / headlights",
      },
    ],
  },
];
