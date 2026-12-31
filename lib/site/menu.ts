// Fullscreen navigation preview configuration, with one coherent archive.
export interface MenuLink {
  index: string;
  label: string;
  href: string;
  soon?: boolean;
  image?: string;
  caption: string;
}
export interface MenuSecondaryLink { label: string; href: string }
export interface MenuSocial { platform: string; label: string; href: string }
export interface MenuConfig {
  brandName: string;
  wordmark: string;
  tagline: string;
  defaultPreview: { image?: string; caption: string; index: string };
  links: MenuLink[];
  secondaryLinks: MenuSecondaryLink[];
  socials: MenuSocial[];
}

export const MENU_CONFIG: MenuConfig = {
  brandName: "APEX WORKS", wordmark: "APEX WORKS", tagline: "Race craft · Engineering · Culture",
  defaultPreview: { image: "/media/curated/track/pitlane.webp", caption: "A motorsport editorial concept", index: "01" },
  links: [
    { index: "01", label: "About", href: "/about", image: "/media/curated/track/pitlane.webp", caption: "The point of view" },
    { index: "02", label: "Team", href: "/team", image: "/media/curated/track/crew.webp", caption: "The people behind the machine" },
    { index: "03", label: "Collection", href: "/merch", image: "/media/curated/merch/shell.webp", caption: "The trackside collection" },
    { index: "04", label: "Journal", href: "/news", image: "/media/curated/engineering/machining.webp", caption: "Notes on form and function" },
    { index: "05", label: "Gallery", href: "/gallery", image: "/media/curated/track/race-speed.webp", caption: "Stories of motion and form" },
    { index: "06", label: "Contact", href: "/contact", image: "/media/curated/track/crew-service.webp", caption: "Start a conversation" },
  ],
  secondaryLinks: [],
  socials: [],
};
