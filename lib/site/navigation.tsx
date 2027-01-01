// Shared destinations and active-route matching for the global navigation.
export interface NavItem {
  title: string;
  href: string;
}

export const MAIN_NAV_LINKS: NavItem[] = [
  { title: "About", href: "/about" },
  { title: "Team", href: "/team" },
  { title: "Racing", href: "/racing" },
  { title: "Partners", href: "/partnerships" },
  { title: "Gallery", href: "/gallery" },
  { title: "Journal", href: "/news" },
  { title: "Collection", href: "/merch" },
];

export const CONTACT_NAV_LINK: NavItem = { title: "Contact", href: "/contact" };

export function isActiveNavLink(pathname: string, href: string): boolean {
  return pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
}
