// Resolves locally supplied stock films on the server; never requests or advertises a missing video.
import { statSync } from "node:fs";
import { join } from "node:path";
import { HERO_SCENES, type HeroScene } from "@/lib/site/constants";
import { FRAME_STUDIES, type FrameStudy } from "@/lib/home/frame-studies";
import { FILMS } from "@/lib/gallery/films";
import type { FilmItem } from "@/lib/gallery/types";

function hasLocalFilm(src: string): boolean {
  try {
    const file = statSync(join(process.cwd(), "public", src));
    return file.isFile() && file.size > 0;
  } catch {
    return false;
  }
}

export function getHeroScenes(): HeroScene[] {
  return HERO_SCENES.map((scene) => ({
    ...scene,
    video: scene.video && hasLocalFilm(scene.video) ? scene.video : undefined,
  }));
}

export function getAvailableFilms(): FilmItem[] {
  return FILMS.filter((film) => hasLocalFilm(film.src));
}

export function getFrameStudies(): FrameStudy[] {
  return FRAME_STUDIES.map((study) => ({
    ...study,
    video: study.video && hasLocalFilm(study.video) ? study.video : undefined,
  }));
}
