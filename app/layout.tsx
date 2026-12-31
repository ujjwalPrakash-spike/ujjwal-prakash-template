// Root layout and self-hosted typography for consistent, offline-capable rendering.
import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE_METADATA } from "@/lib/site/constants";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Navbar } from "@/components/features/navigation/Navbar";
import { SiteFooter } from "@/components/ui/SiteFooter";
import "./globals.css";

const clash = localFont({
  src: [
    { path: "../public/fonts/ClashGrotesk-Regular.woff2", weight: "400" },
    { path: "../public/fonts/ClashGrotesk-Medium.woff2", weight: "500" },
    { path: "../public/fonts/ClashGrotesk-Semibold.woff2", weight: "600" },
    { path: "../public/fonts/ClashGrotesk-Bold.woff2", weight: "700" },
  ],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: SITE_METADATA.title, template: "%s | APEX WORKS" },
  description: SITE_METADATA.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${clash.variable} dark h-full`}>
      <body className="min-h-full bg-neutral-950 text-white antialiased font-sans flex flex-col">
        <Navbar />
        <SmoothScroll>{children}</SmoothScroll>
        <SiteFooter />
      </body>
    </html>
  );
}
