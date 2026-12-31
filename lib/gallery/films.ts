// Local film allowlist; only present MP4s are exposed in the journal and gallery.
import type { FilmItem } from "./types";

export const FILMS: FilmItem[] = [
  { id: "driver-preparation", title: "Driver preparation", src: "/media/curated/films/driver-preparation.mp4", poster: "/media/curated/films/driver-preparation.webp" },
  { id: "pitstop-detail", title: "Pit-stop precision", src: "/media/curated/films/pitstop-detail.mp4", poster: "/media/curated/films/pitstop-detail.webp" },
  { id: "track-motion", title: "Circuit in motion", src: "/media/curated/films/track-motion.mp4", poster: "/media/curated/films/track-motion.webp" },
  { id: "pit-crew", title: "People in the paddock", src: "/media/curated/films/pit-crew.mp4", poster: "/media/curated/films/pit-crew.webp" },
];
