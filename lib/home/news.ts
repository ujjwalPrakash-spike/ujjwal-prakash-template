// Home journal index, using actual article routes and matching editorial imagery.
export type NewsItem = {
  title: string;
  href: string;
  source: string;
  date?: string;
  image?: string;
  summary?: string;
};

export const NEWS_ITEMS: NewsItem[] = [
  { title: "Before the car rolls", source: "Race craft", href: "/news/before-the-car-rolls", image: "/media/curated/track/crew-service.webp", summary: "The preparation that happens before the first lap." },
  { title: "Aerodynamics is a compromise", source: "Engineering", href: "/news/aerodynamics-as-compromise", summary: "The trade-off between grip and drag." },
  { title: "The materials that do the work", source: "Materials", href: "/news/materials-that-do-the-work", summary: "A study of fabrication, texture and function." },
];
