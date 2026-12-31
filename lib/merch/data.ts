// Six photographic reference objects for the fictional trackside collection.
import type { Product, MerchDetailColumn } from "./types";
import { MERCH_CONFIG } from "./config";

const MERCH_MEDIA = "/media/curated/merch";

export const PRODUCTS: Product[] = [
  {
    id: "m-01", slug: "track-jacket", name: "Trackside jacket", price: 145, category: "apparel",
    featured: true, available: true,
    images: [{ src: `${MERCH_MEDIA}/shell.webp`, alt: "Black quilted hooded jacket on a rail", width: 667, height: 1000 }],
    description: "A reference for the outer layer: dark, practical and easy to wear from early arrivals to the last session of the day.",
    details: ["Hooded silhouette", "Dark neutral palette", "Layering reference"],
  },
  {
    id: "m-02", slug: "weekend-duffel", name: "Weekend duffel", price: 95, category: "gear", available: true,
    images: [{ src: `${MERCH_MEDIA}/duffel.webp`, alt: "Black duffel with brown carrying handles", width: 1000, height: 667 }],
    description: "A compact carry reference for the essentials of a race weekend.",
    details: ["Soft-sided profile", "Contrasting carry handles", "Travel-ready shape"],
  },
  {
    id: "m-03", slug: "six-panel-cap", name: "Six-panel cap", price: 35, category: "apparel", available: true,
    images: [{ src: `${MERCH_MEDIA}/cap.webp`, alt: "Close-up of a dark textured cap brim", width: 1000, height: 753 }],
    description: "A material study of the understated everyday cap, seen through texture, stitching and shadow.",
    details: ["Curved brim", "Visible tonal stitching", "Dark fabric"],
  },
  {
    id: "m-04", slug: "driver-gloves", name: "Driving gloves", price: 80, category: "gear", available: true,
    images: [{ src: `${MERCH_MEDIA}/gloves.webp`, alt: "Pair of black protective gloves", width: 1000, height: 667 }],
    description: "A reference for grip, feel and the tactile relationship between hand and machine.",
    details: ["Black protective profile", "Articulated fingers", "Photography reference, not certified race equipment"],
  },
  {
    id: "m-05", slug: "track-bottle", name: "Field bottle", price: 30, category: "gear", available: true,
    images: [{ src: `${MERCH_MEDIA}/bottle.webp`, alt: "Light-colored reusable bottle outdoors", width: 667, height: 1000 }],
    description: "An everyday object for the long hours spent outside: simple, portable and visually quiet.",
    details: ["Neutral finish", "Compact profile", "Reusable object reference"],
  },
  {
    id: "m-06", slug: "off-duty-tee", name: "Off-duty tee", price: 45, category: "limited", available: true,
    images: [{ src: `${MERCH_MEDIA}/sweatshirt.webp`, alt: "Light neutral top with a ribbed neckline", width: 667, height: 1000 }],
    description: "A light neutral top as a counterpoint to the darker pieces in the collection.",
    details: ["Neutral tone", "Casual silhouette", "Texture-led styling"],
  },
];

export function formatMerchPrice(amount: number): string {
  return new Intl.NumberFormat(MERCH_CONFIG.locale, {
    style: "currency", currency: MERCH_CONFIG.currency, maximumFractionDigits: 0,
  }).format(amount);
}

export function getMerchStats(products: Product[]) {
  return {
    total: products.length,
    categories: new Set(products.map((product) => product.category)).size,
    available: products.filter((product) => product.available).length,
  };
}

export const DETAILS_STRIP_COLUMNS: MerchDetailColumn[] = [
  { index: "01 / FORM", title: "Simple silhouettes", body: "A visual vocabulary of understated outerwear, compact carry pieces and everyday layers." },
  { index: "02 / MATERIAL", title: "Texture and function", body: "A focus on fabric, stitching, hardware and the details that become familiar through use." },
  { index: "03 / CONTEXT", title: "A concept collection", body: "Independent stock photographs illustrate the proposed visual direction. These pieces are not offered for purchase." },
];
