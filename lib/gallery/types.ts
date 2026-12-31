// Typed media and collection definitions for the editorial archive.

export type GallerySeries = "Track & Motion" | "Machine & Form" | "People & Practice";

export interface GalleryPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export interface GalleryEvent {
  slug: string;
  title: string;
  series: GallerySeries;
  date: string;
  location: string;
  cover: string;
  coverAlt: string;
  summary?: string;
  photos: GalleryPhoto[];
  videos?: string[];
}

export interface FilmItem {
  id: string;
  title: string;
  duration?: string;
  src: string;
  poster: string;
}

export type Density = "S" | "M" | "L";
