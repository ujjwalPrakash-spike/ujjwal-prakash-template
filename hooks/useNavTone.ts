// Determines the navigation surface from the page section beneath the fixed rail.
"use client";

import { useEffect, useState } from "react";
import type { Surface } from "@/lib/tokens";

const SECTION_SELECTOR = [
  "[data-nav-surface]",
  "section.bg-paper", "section.bg-white", "section.bg-neutral-950",
  "section.bg-black", "main.bg-paper", "main.bg-neutral-950",
  "footer.bg-neutral-950",
].join(",");

export function useNavTone(pathname: string): Surface {
  const [tone, setTone] = useState<Surface>("dark");

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const underRail = document.elementsFromPoint(window.innerWidth / 2, 42)
        .filter((element) => !element.closest(".site-chrome"));
      for (const element of underRail) {
        const surface = element.closest(SECTION_SELECTOR);
        if (!surface) continue;
        const declared = surface.getAttribute("data-nav-surface");
        const light = declared === "light" || (!declared && (surface.classList.contains("bg-paper") || surface.classList.contains("bg-white")));
        setTone(light ? "light" : "dark");
        return;
      }
      setTone("dark");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return tone;
}
