// Original editorial articles about racing culture, technique and craft.
import type { NewsPost } from "@/lib/news/types";

const MEDIA = "/media/curated";
const AUTHOR = "APEX WORKS Editorial";

export const NEWS_POSTS: NewsPost[] = [
  {
    slug: "discipline-of-consistency",
    title: "The discipline of consistency",
    date: "2026-12-31",
    category: "Track",
    excerpt:
      "A single fast lap makes a good photograph. Repeating the performance is what makes endurance racing compelling.",
    cover: `${MEDIA}/track/race-speed.webp`,
    coverAlt: "Orange and black racing car photographed in motion",
    author: AUTHOR,
    featured: true,
    tags: ["Endurance", "Driving", "Racecraft"],
    body: [
      {
        type: "p",
        content:
          "The quickest moment of a race is often the easiest to celebrate. But a long stint asks a different question: can the driver keep making good decisions when the tyres change, traffic appears and fatigue begins to accumulate?",
      },
      { type: "h2", content: "Repeatability matters" },
      {
        type: "p",
        content:
          "A consistent reference at the braking zone lets a driver judge what has changed from one lap to the next. The aim is not to follow a rigid script. It is to understand when and why an adjustment is needed, so that changing conditions do not become guesswork.",
      },
      {
        type: "figure",
        src: `${MEDIA}/track/race-corner.webp`,
        width: 1000,
        height: 750,
        alt: "Two racing cars negotiating a circuit corner",
        caption: "Race lines change with the car, the corner and the traffic around it.",
      },
      { type: "h2", content: "The longer view" },
      {
        type: "p",
        content:
          "A race is made up of decisions about pace, tyre condition and other cars. Time saved in one corner matters only in the context of what it costs elsewhere. The pleasure of watching endurance racing is noticing those quiet compromises, not just the spectacular passes.",
      },
    ],
  },
  {
    slug: "before-the-car-rolls",
    title: "Before the car rolls",
    date: "2026-12-22",
    category: "Paddock",
    excerpt:
      "The garage is where the race takes shape: a series of checks, handoffs and carefully rehearsed habits.",
    cover: `${MEDIA}/track/crew-service.webp`,
    coverAlt: "Race crew working together around an orange racing car",
    author: AUTHOR,
    tags: ["Crew", "Endurance", "Preparation"],
    body: [
      {
        type: "p",
        content:
          "Step away from the grandstand and the paddock reveals a slower, more deliberate version of motorsport. People inspect parts, compare observations and prepare equipment. The momentum of the circuit depends on this work being done before it is needed.",
      },
      { type: "h2", content: "A shared language" },
      {
        type: "p",
        content:
          "Clear roles are valuable because a busy garage brings different disciplines together. The useful question is not simply whether a task was completed, but whether the next person has the information needed to take over without confusion.",
      },
      {
        type: "figure",
        src: `${MEDIA}/engineering/workshop.webp`,
        width: 1000,
        height: 667,
        alt: "Race team members and stacked wheels in a workshop",
        caption: "The garage brings equipment, people and preparation into one shared space.",
      },
      { type: "h2", content: "Where the routine earns its value" },
      {
        type: "p",
        content:
          "Preparation creates room for the unexpected. A useful routine makes it easier to notice something unusual rather than treating every observation as a new problem. It is the repetition, the checking and the deliberate communication that give the fast moments their foundation.",
      },
    ],
  },
  {
    slug: "driver-and-machine",
    title: "The driver and the machine",
    date: "2026-12-12",
    category: "Paddock",
    excerpt:
      "Driving begins with observation: how a car responds, what the driver feels and what changes from one lap to the next.",
    cover: `${MEDIA}/track/driver.webp`,
    coverAlt: "Helmeted driver seated in the racing cockpit",
    author: AUTHOR,
    tags: ["Driving", "Racecraft", "Preparation"],
    body: [
      {
        type: "p",
        content:
          "From the outside, a race car is a collection of precise shapes and moving parts. From the cockpit, it becomes a stream of sensations. The driver notices changes in steering weight, brake response and traction, then describes those observations to the crew.",
      },
      { type: "h2", content: "Turning a feeling into a useful observation" },
      {
        type: "p",
        content:
          "A comment becomes more valuable when it names the part of a corner and the conditions in which something occurred. Instead of a broad verdict on the car, a driver can distinguish between entry, mid-corner and exit. That helps the team decide what to examine next.",
      },
      {
        type: "figure",
        src: `${MEDIA}/track/driver-gloves.webp`,
        width: 667,
        height: 1000,
        alt: "Driver's hands and gloves in the paddock",
        caption: "A small moment before returning to the track.",
      },
      { type: "h2", content: "Two ways of seeing" },
      {
        type: "p",
        content:
          "Data and driver feedback complement one another. Recorded measurements show what happened at the car; a driver's account adds context about when a change was noticed and why it mattered. Neither needs to be treated as the whole story.",
      },
    ],
  },
  {
    slug: "aerodynamics-as-compromise",
    title: "Aerodynamics is a compromise",
    date: "2026-11-28",
    category: "Engineering",
    excerpt:
      "The shape of a race car tells a story about competing priorities: grip, drag, stability and the freedom to keep moving.",
    cover: `${MEDIA}/track/pitlane.webp`,
    coverAlt: "Rear of a racing car beneath a large rear wing in a pit garage",
    author: AUTHOR,
    tags: ["Aerodynamics", "Racecraft", "Engineering"],
    body: [
      {
        type: "p",
        content:
          "The prominent wings and ducts on a racing car are the visible parts of a broader set of compromises. Aerodynamic downforce can help tyres generate grip, but developing that force can also increase drag. Cooling, mechanical packaging and stability matter as much as the silhouette.",
      },
      { type: "h2", content: "Balance rather than a single number" },
      {
        type: "p",
        content:
          "A car must remain usable through changes in speed and direction. An aerodynamic package therefore has to work together with its tyres and suspension, not independently of them. How the car behaves as it approaches a corner can be just as important as the maximum load it produces in isolation.",
      },
      { type: "h2", content: "Reading the shape" },
      {
        type: "p",
        content:
          "Look at the rear of a racing car and consider the relationship between wing, bodywork and the space beneath it. Each surface exists in an airflow altered by neighbouring surfaces. This is why a race car is best understood as a system rather than a collection of aerodynamic accessories.",
      },
      {
        type: "figure",
        src: `${MEDIA}/track/race-corner.webp`,
        width: 1000,
        height: 750,
        alt: "Two racing cars cornering on a circuit",
        caption: "The design matters most when the car is in its working environment.",
      },
    ],
  },
  {
    slug: "materials-that-do-the-work",
    title: "The materials that do the work",
    date: "2026-11-13",
    category: "Engineering",
    excerpt:
      "A closer look at the understated craft behind performance: material selection, machining and attention to finish.",
    cover: `${MEDIA}/engineering/components.webp`,
    coverAlt: "Close-up of machined metal components with repeating shapes",
    author: AUTHOR,
    tags: ["Materials", "Machining", "Engineering"],
    body: [
      {
        type: "p",
        content:
          "The attraction of a machined part is often visual: repeating shapes, a clean edge, a surface that catches the light. Yet its appearance is only one trace left by the work of designing and making a component to do a particular job.",
      },
      { type: "h2", content: "Choose the material for the job" },
      {
        type: "p",
        content:
          "Weight is an important consideration in motorsport, but it is not the only one. Strength, stiffness, heat, corrosion, inspection and repair all help determine whether a material is appropriate. Two components that appear similar may have very different requirements.",
      },
      {
        type: "figure",
        src: `${MEDIA}/engineering/machining.webp`,
        width: 1000,
        height: 920,
        alt: "A cutting tool machining a metal workpiece",
        caption: "Machining turns a designed geometry into a physical part.",
      },
      { type: "h2", content: "The finish is part of the process" },
      {
        type: "p",
        content:
          "A useful design anticipates how a part will be made, assembled and maintained. An elegant form is one in which those constraints have been considered together, rather than something that looks convincing only in a rendering.",
      },
    ],
  },
];
