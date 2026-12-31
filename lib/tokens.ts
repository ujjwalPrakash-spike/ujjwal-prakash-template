// Global design tokens, surface color mappings, and easing curves.

export type Surface = "dark" | "light";

export const NAV_HEIGHT = 76;
export const NAV_HEIGHT_SCROLLED = 76;
export const NAV_HEIGHT_MOBILE = 76;
export const NAV_HEIGHT_MOBILE_SCROLLED = 76;
export const NAV_INSET = "clamp(20px, 5vw, 80px)";
export const HEADER_STACK_HEIGHT = 132;
export const STICKY_OFFSET_MERCH = 148; // 76px rail + 48px filter bar + 24px gap
export const ACCENT_BLUE = "#d9fe43";

export const TOKENS = {
  containerMax: "1440px",
  paddingInline: "clamp(24px, 6vw, 96px)",
  paddingVertical: "clamp(80px, 12vh, 160px)",
  radiusPortrait: "clamp(16px, 2vw, 28px)",
  radiusImage: "clamp(20px, 2.4vw, 32px)",
  scrollMarginTop: "120px",
  headerHeight: NAV_HEIGHT,
  headerHeightScrolled: NAV_HEIGHT_SCROLLED,
  stickyOffsetMerch: STICKY_OFFSET_MERCH,
  indexHeight: 56,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
  durationLine: 1.1,
  durationText: 0.9,
  durationImage: 1.2,
} as const;

export const SURFACES: Record<Surface, {
  bg: string;
  text: string;
  textMuted: string;
  hairline: string;
  accent: string;
  focus: string;
}> = {
  dark: {
    bg: "bg-neutral-950",
    text: "text-white",
    textMuted: "text-white/60",
    hairline: "bg-white/10",
    accent: "#d9fe43",
    focus: "focus-visible:outline-accent-signal",
  },
  light: {
    bg: "bg-paper",
    text: "text-neutral-950",
    textMuted: "text-neutral-950/60",
    hairline: "bg-neutral-950/10",
    accent: "neutral-950",
    focus: "focus-visible:outline-neutral-950",
  },
};
