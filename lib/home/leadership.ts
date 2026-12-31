// Curated home chapter cards tied to the broader motorsport editorial.
export interface LeadershipCardItem {
  id: string;
  index: string;
  title: string;
  line: string;
  category: string;
  image?: string;
  imageAlt?: string;
  href: string;
}

export interface LeadershipSectionData {
  sectionIndex: string;
  sectionTag: string;
  heading: string;
  subheading: string;
  cards: LeadershipCardItem[];
}

export const LEADERSHIP_SECTION_DATA: LeadershipSectionData = {
  sectionIndex: "02",
  sectionTag: "The archive",
  heading: "Three sides of speed.",
  subheading: "Follow the work from the circuit to the garage, and everything that happens in between.",
  cards: [
    {
      id: "track", index: "01", title: "On the circuit", line: "Cars in motion. The race as a visual language.", category: "Photography",
      image: "/media/curated/track/race-speed.webp", imageAlt: "Race cars on a circuit", href: "/gallery",
    },
    {
      id: "machine", index: "02", title: "Anatomy of a machine", line: "The shapes and systems that turn a car into a race car.", category: "Engineering",
      image: "/media/curated/engineering/components.webp", imageAlt: "Precision-machined metal components", href: "/team",
    },
    {
      id: "after-hours", index: "03", title: "After the chequered flag", line: "A quieter view of the culture surrounding the track.", category: "Paddock",
      image: "/media/curated/track/crew.webp", imageAlt: "Mechanics preparing a race car", href: "/about",
    },
  ],
};
