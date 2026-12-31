// Image-led paddock culture stories and race weekend chapters.

const MEDIA = "/media/curated";

export interface StudentCouncil {
  id: string;
  title: string;
  logo: string;
  alt: string;
  description: string;
}

export interface CampusFestival {
  id: string;
  title: string;
  description: string;
}

export const STUDENT_COUNCILS: StudentCouncil[] = [
  {
    id: "garage",
    title: "Inside the garage",
    logo: `${MEDIA}/track/pitlane.webp`,
    alt: "Rear of a race car inside the garage",
    description:
      "Before anything reaches the circuit, the car is prepared, checked and understood. This quieter side of racing is a world of tools, notes and small decisions.",
  },
  {
    id: "track",
    title: "Trackside",
    logo: `${MEDIA}/track/race-corner.webp`,
    alt: "Motorsport action on track",
    description:
      "The circuit gives the work its context. Every corner creates a different demand, while the changing light and weather give the weekend its own character.",
  },
  {
    id: "details",
    title: "The small details",
    logo: `${MEDIA}/track/driver-gloves.webp`,
    alt: "Racing suit and gloves in close-up",
    description:
      "A cleanly machined part, a worn glove, a set of markings on a tyre: the details reveal the work that often goes unseen.",
  },
];

export const CAMPUS_FESTIVALS: CampusFestival[] = [
  {
    id: "friday",
    title: "Prepare",
    description:
      "Early in the weekend, preparation and practice establish the foundation. The team makes the car familiar, repeatable and ready for harder running.",
  },
  {
    id: "saturday",
    title: "Find pace",
    description:
      "Session by session, the pieces come together. Concentration shifts toward understanding the conditions and bringing out the potential of the package.",
  },
  {
    id: "sunday",
    title: "Execute",
    description:
      "Race day is the point where preparation, communication and judgement meet. It is the culmination of many small things done well.",
  },
];
