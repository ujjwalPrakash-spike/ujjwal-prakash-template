// Editorial content and section definitions for the APEX WORKS About page.

const ABOUT_MEDIA = "/media/curated";

export const ABOUT_SECTIONS = [
  { id: "about", index: "01", label: "Overview" },
  { id: "academics", index: "02", label: "Philosophy" },
  { id: "research", index: "03", label: "Engineering" },
  { id: "alumni", index: "04", label: "Race programme" },
  { id: "faculty", index: "05", label: "The crew" },
  { id: "activities", index: "06", label: "Paddock culture" },
] as const;

export const ABOUT_HERO_CONTENT = {
  eyebrow: "THE PHILOSOPHY",
  title: "Apex Works",
  subcopy:
    "An independent motorsport concept shaped by the obsessive craft of racing, from the first sketch to the final lap.",
};

export const ABOUT_INTRO_CONTENT = {
  id: "about",
  index: "01",
  title: "The pursuit of precision",
  quote:
    "Speed is the visible part. Everything beneath it is discipline.",
  paragraphs: [
    "Apex Works is an editorial study of modern motorsport: the machines, the people and the quiet work that transforms an idea into performance.",
    "Our design language begins in the garage. Every exposed fastener, machined surface and handwritten setup note tells the same story: engineering is a conversation between intuition, measurement and repetition.",
    "The project brings the world of endurance racing together with a considered visual identity. It explores how technical information, photographic storytelling and the atmosphere of the paddock can inhabit the same space.",
    "Apex Works is a fictional marque and design concept. Its imagery celebrates the culture of motorsport and is presented for editorial illustration.",
  ],
  image: {
    src: `${ABOUT_MEDIA}/track/race-corner.webp`,
    alt: "Two GT race cars cornering over painted kerbs",
  },
};

export const ACADEMICS_CONTENT = {
  id: "academics",
  index: "02",
  title: "The engineering philosophy",
  lead:
    "The best race cars are not defined by a single extraordinary component. They are built around a series of considered decisions: what to simplify, what to protect and where to pursue the next improvement. The work begins by asking better questions.",
  image: {
    src: `${ABOUT_MEDIA}/engineering/machining.webp`,
    alt: "Close-up of a CNC machine shaping a metal component",
  },
};

export const RESEARCH_CONTENT = {
  id: "research",
  index: "03",
  title: "Inside the garage",
  paragraphs: [
    "A racing garage is a moving laboratory. Mechanical setup, aerodynamics, data analysis and driver feedback all contribute to understanding what the car is doing, rather than guessing what it should do.",
    "The details matter: how a component feels during assembly, how a tyre changes through a stint and how a seemingly small adjustment affects the whole package. Performance is not one breakthrough but a culture of iteration.",
  ],
  image: {
    src: `${ABOUT_MEDIA}/engineering/workshop.webp`,
    alt: "People in a garage standing behind a row of racing tyres",
  },
};

export const ALUMNI_CONTENT = {
  id: "alumni",
  index: "04",
  title: "The race programme",
  bannerImage: {
    src: `${ABOUT_MEDIA}/track/race-speed.webp`,
    alt: "Orange and black race car in motion, photographed with a panning technique",
  },
  paragraphs: [
    "A race weekend has a rhythm of its own. The first sessions establish a baseline; the next bring a sharper understanding of the car and the circuit. Every lap is an opportunity to learn.",
    "Endurance racing makes the relationship between speed and consistency visible. It rewards clean execution, measured decisions and an awareness of how the race is unfolding as a whole.",
    "The following programme notes outline the disciplines that inform the Apex Works racing concept.",
  ],
};

export const FACULTY_CONTENT = {
  id: "faculty",
  index: "05",
  title: "Behind the machine",
  paragraphBeforeLink: "A car is only one half of the picture. The ",
  linkText: "team and roster",
  linkHref: "/team",
  paragraphAfterLink:
    " explore the human side of racing: the different disciplines that come together around a shared objective. Communication, precision and trust are as important here as outright speed.",
  image: {
    src: `${ABOUT_MEDIA}/track/crew.webp`,
    alt: "Mechanics preparing a race car in the garage",
  },
};

export const CAMPUS_LIFE_CONTENT = {
  id: "activities",
  index: "06",
  title: "Life beyond the lap",
  intro:
    "The paddock is a place of contrasts: early mornings, long silences, precise movements and sudden bursts of energy. Its visual culture is shaped as much by people and atmosphere as it is by the machinery itself.",
  innovationTitle: "Always in development",
  innovationParagraph:
    "The appeal of racing lies in the fact that the work never quite ends. There is another setup to consider, another detail to study and another way to tell the story. Apex Works treats that ongoing process as the heart of the project.",
};
