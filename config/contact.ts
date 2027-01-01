// Contact page configuration: editorial headers, topics, studio coordinates, and FAQ entries.

export interface TopicOption {
  value: string;
  label: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactConfig {
  mockSubmit: boolean;
  eyebrow: string;
  title: string;
  intro: string;
  quickFacts: {
    responseTime: string;
    email: string;
    phone: string;
    phoneHref: string;
    hours: string;
  };
  topics: TopicOption[];
  address: {
    name: string;
    lines: string[];
    phone: string;
    phoneHref: string;
    email: string;
    emailHref: string;
    hours: string;
    mapUrl: string;
    mapLabel: string;
    image: string;
  };
  visitSection: {
    title: string;
    hours: string;
    image: string;
  };
  consentLabel: string;
  termsLink: { label: string; href: string };
  privacyLink: { label: string; href: string };
  channelsIntro: string;
  faqs: FaqItem[];
}

export const CONTACT_CONFIG: ContactConfig = {
  mockSubmit: true,
  eyebrow: "Start a conversation",
  title: "Contact",
  intro: "Questions about the concept, the editorial direction or the website? This is a demonstration contact form; no messages are sent.",
  quickFacts: { responseTime: "Preview only", email: "", phone: "", phoneHref: "", hours: "" },
  topics: [
    { value: "partnership", label: "Commercial partnership" },
    { value: "race-seat", label: "Race seat and driver enquiries" },
    { value: "design", label: "Design and editorial" },
    { value: "engineering", label: "Motorsport and engineering" },
    { value: "photography", label: "Photography and film" },
    { value: "general", label: "General inquiry" },
  ],
  address: {
    name: "APEX WORKS · Concept", lines: [],
    phone: "", phoneHref: "", email: "", emailHref: "", hours: "", mapUrl: "", mapLabel: "",
    image: "/media/curated/engineering/workshop.webp",
  },
  visitSection: { title: "Concept reference", hours: "", image: "/media/curated/architecture/atelier.webp" },
  consentLabel: "I understand this is a demonstration form and no message will be sent.",
  termsLink: { label: "", href: "" },
  privacyLink: { label: "", href: "" },
  channelsIntro: "",
  faqs: [
    { id: "demo", question: "Does this form send a message?", answer: "No. It is a functional template demonstration. The form runs validation locally and simulates the confirmation state." },
    { id: "collection", question: "Can I purchase an item in the collection?", answer: "The collection features independent photographic references and illustrative prices. It is not an active store." },
    { id: "imagery", question: "Who created the photographs?", answer: "The editorial photography comes from stock contributors and existing project material. Image credits are recorded with the project's asset library." },
  ],
};
