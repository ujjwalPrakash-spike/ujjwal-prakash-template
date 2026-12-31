// Global identity and the four-shot editorial film sequence.
export const SITE_METADATA = {
  title: "APEX WORKS — Form follows speed",
  description: "An independent motorsport editorial concept exploring race craft, engineering and the culture of the paddock.",
} as const;

export interface HeroScene {
  id: string;
  label: string;
  poster: string;
  video?: string;
  objectPosition?: string;
}

const FILM_ROOT = "/media/curated/films";

export const HERO_SCENES: readonly HeroScene[] = [
  {
    id: "preparation",
    label: "Driver preparation",
    poster: `${FILM_ROOT}/driver-preparation.webp`,
    video: `${FILM_ROOT}/driver-preparation.mp4`,
  },
  {
    id: "precision",
    label: "Pit-stop precision",
    poster: `${FILM_ROOT}/pitstop-detail.webp`,
    video: `${FILM_ROOT}/pitstop-detail.mp4`,
  },
  {
    id: "motion",
    label: "Circuit in motion",
    poster: `${FILM_ROOT}/track-motion.webp`,
    video: `${FILM_ROOT}/track-motion.mp4`,
  },
  {
    id: "people",
    label: "People in the paddock",
    poster: `${FILM_ROOT}/pit-crew.webp`,
    video: `${FILM_ROOT}/pit-crew.mp4`,
  },
];
