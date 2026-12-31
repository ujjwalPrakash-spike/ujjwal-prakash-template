// Factual editorial observations attached to the available licensed photographs.
export interface FrameObservation {
  title: string;
  description: string;
  origin: string;
}

export interface FrameStudy {
  id: string;
  title: string;
  image: string;
  alt: string;
  credit: string;
  observations: [FrameObservation, FrameObservation];
  href: string;
  video?: string;
}

const MEDIA = "/media/curated";
export const FRAME_STUDIES: FrameStudy[] = [
  {
    id: "circuit",
    title: "Circuit",
    image: `${MEDIA}/track/race-corner.webp`,
    alt: "Two racing cars on a bend with a coloured kerb",
    credit: "Telmo Antunes / Pexels",
    observations: [
      { title: "The racing line", description: "Two cars, one corner. The road position of each car shapes the space available to the other.", origin: "55% 48%" },
      { title: "The edge of the track", description: "The painted kerb makes the boundary visible. Drivers balance using the available width with maintaining grip.", origin: "15% 78%" },
    ],
    href: "/news/discipline-of-consistency",
    video: `${MEDIA}/films/track-motion.mp4`,
  },
  {
    id: "machine",
    title: "Machine",
    image: `${MEDIA}/engineering/machining.webp`,
    alt: "A milling cutter and metal workpiece",
    credit: "Daniel Smyth / Pexels",
    observations: [
      { title: "The cutting tool", description: "The cutter meets the workpiece. Accurate parts depend on controlling a series of small, repeatable operations.", origin: "50% 40%" },
      { title: "The workpiece", description: "Before assembly, every machined surface needs to meet its intended shape and tolerance.", origin: "50% 76%" },
    ],
    href: "/news/materials-that-do-the-work",
    video: `${MEDIA}/films/pitstop-detail.mp4`,
  },
  {
    id: "paddock",
    title: "Paddock",
    image: `${MEDIA}/track/crew-service.webp`,
    alt: "Mechanics working around the open bonnet of an orange race car",
    credit: "Caio Renato de Campos / Pexels",
    observations: [
      { title: "Access to the car", description: "The open bonnet exposes a working area. The design of access matters whenever a car needs inspection or service.", origin: "57% 37%" },
      { title: "The people", description: "Multiple crew members share a small working space. Preparation relies on coordination as much as individual expertise.", origin: "33% 40%" },
    ],
    href: "/news/before-the-car-rolls",
    video: `${MEDIA}/films/pit-crew.mp4`,
  },
];
