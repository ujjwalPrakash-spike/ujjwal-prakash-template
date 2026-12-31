// Footer routes for the APEX WORKS editorial concept.
export type FooterLink = { label: string; href: string; external?: boolean };
export type FooterColumn = { title: string; links: FooterLink[] };

export const FOOTER_COLUMNS: FooterColumn[] = [
  { title: "Explore", links: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Team", href: "/team" }] },
  { title: "Archive", links: [{ label: "Gallery", href: "/gallery" }, { label: "Journal", href: "/news" }, { label: "Collection", href: "/merch" }] },
  { title: "Information", links: [{ label: "Contact", href: "/contact" }] },
];
