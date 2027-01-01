// tina/config.ts
import { defineConfig } from "tinacms";
import dotenv from "dotenv";

// tina/collections/racing.ts
var singleton = { allowedActions: { create: false, delete: false } };
var racingCollections = [
  {
    name: "racingProgramme",
    label: "Racing programme",
    path: "content/racing-programme",
    format: "json",
    ui: singleton,
    fields: [
      { type: "string", name: "name", label: "Team name", required: true },
      { type: "string", name: "description", label: "Programme introduction", required: true, ui: { component: "textarea" } },
      { type: "boolean", name: "demoMode", label: "Show example-content disclosure", description: "Turn off only once the example entries, results, photos and partnership offers have been replaced." }
    ]
  },
  {
    name: "raceEvents",
    label: "Calendar & race results",
    path: "content/race-events",
    format: "json",
    fields: [
      { type: "string", name: "name", label: "Event name", isTitle: true, required: true },
      { type: "string", name: "series", label: "Championship", required: true },
      { type: "string", name: "round", label: "Round", required: true },
      { type: "string", name: "venue", label: "Circuit", required: true },
      { type: "string", name: "location", label: "Location", required: true },
      { type: "datetime", name: "start", label: "Race start (date and time)", required: true, ui: { dateFormat: "YYYY-MM-DD", timeFormat: "HH:mm" } },
      { type: "datetime", name: "end", label: "Race end (date and time)", required: true, ui: { dateFormat: "YYYY-MM-DD", timeFormat: "HH:mm" } },
      { type: "string", name: "status", label: "Event status", required: true, options: [{ label: "Scheduled", value: "scheduled" }, { label: "Completed", value: "completed" }, { label: "Cancelled", value: "cancelled" }] },
      { type: "image", name: "image", label: "Event photograph" },
      { type: "string", name: "imageAlt", label: "Photo description" },
      { type: "string", name: "detailsUrl", label: "Official event or timing link" },
      {
        type: "object",
        name: "results",
        label: "Car results",
        list: true,
        ui: { itemProps: (item) => ({ label: item?.carNumber ? `Car #${item.carNumber}` : "New result" }) },
        fields: [
          { type: "string", name: "carNumber", label: "Car number", required: true },
          { type: "string", name: "drivers", label: "Drivers (names)", required: true },
          { type: "string", name: "finishStatus", label: "Finish status", required: true, options: [{ label: "Finished", value: "finished" }, { label: "DNF", value: "dnf" }, { label: "DNS", value: "dns" }, { label: "DSQ", value: "dsq" }] },
          { type: "number", name: "overallPosition", label: "Overall finishing position" },
          { type: "number", name: "classPosition", label: "Class finishing position" },
          { type: "number", name: "points", label: "Championship points" }
        ]
      }
    ]
  },
  {
    name: "car",
    label: "Race cars",
    path: "content/car",
    format: "json",
    fields: [
      { type: "string", name: "modelName", label: "Car model", isTitle: true, required: true },
      { type: "string", name: "giantTitle", label: "Display name", required: true },
      { type: "string", name: "number", label: "Car number", required: true },
      { type: "string", name: "badge", label: "Class / discipline" },
      { type: "string", name: "description", label: "Car description", required: true, ui: { component: "textarea" } },
      { type: "image", name: "carCutoutImage", label: "Car photo or cutout" },
      { type: "string", name: "imageAlt", label: "Photo description" },
      {
        type: "object",
        name: "specs",
        label: "Specifications",
        list: true,
        ui: { itemProps: (item) => ({ label: item?.label || "Specification" }) },
        fields: [
          { type: "string", name: "label", label: "Label", required: true },
          { type: "string", name: "value", label: "Value", required: true },
          { type: "string", name: "unit", label: "Unit (optional)" }
        ]
      }
    ]
  },
  {
    name: "drivers",
    label: "Driver line-up",
    path: "content/drivers",
    format: "json",
    fields: [
      { type: "string", name: "name", label: "Driver name", isTitle: true, required: true },
      { type: "string", name: "number", label: "Car number", required: true },
      { type: "string", name: "nationality", label: "Nationality" },
      { type: "string", name: "role", label: "Driver role" },
      { type: "image", name: "image", label: "Driver portrait" },
      { type: "string", name: "imageAlt", label: "Photo description" },
      { type: "string", name: "bio", label: "Driver biography", ui: { component: "textarea" } },
      {
        type: "object",
        name: "stats",
        label: "Profile highlights",
        list: true,
        ui: { itemProps: (item) => ({ label: item?.label || "Highlight" }) },
        fields: [
          { type: "string", name: "label", label: "Label", required: true },
          { type: "string", name: "value", label: "Value", required: true }
        ]
      }
    ]
  },
  {
    name: "partnerships",
    label: "Partnerships & sponsors",
    path: "content/partnerships",
    format: "json",
    ui: singleton,
    fields: [
      { type: "string", name: "headline", label: "Headline", required: true },
      { type: "string", name: "introduction", label: "Introduction", required: true, ui: { component: "textarea" } },
      { type: "string", name: "email", label: "Partnership enquiry email" },
      {
        type: "object",
        name: "partners",
        label: "Current partners",
        list: true,
        ui: { itemProps: (item) => ({ label: item?.name || "Partner" }) },
        fields: [
          { type: "string", name: "name", label: "Partner name", required: true },
          { type: "string", name: "category", label: "Partner category", required: true },
          { type: "image", name: "logo", label: "Approved partner logo" },
          { type: "string", name: "website", label: "Partner website" }
        ]
      },
      {
        type: "object",
        name: "opportunities",
        label: "Available partnership opportunities",
        list: true,
        ui: { itemProps: (item) => ({ label: item?.title || "Opportunity" }) },
        fields: [
          { type: "string", name: "title", label: "Title", required: true },
          { type: "string", name: "description", label: "Description", required: true, ui: { component: "textarea" } },
          { type: "string", name: "benefits", label: "Potential benefits", list: true }
        ]
      }
    ]
  }
];

// tina/config.ts
dotenv.config({ path: ".env.local" });
dotenv.config();
var branch = process.env.NEXT_PUBLIC_TINA_BRANCH || process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF || process.env.HEAD || "main";
var config_default = defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: "admin",
    publicFolder: "public"
  },
  media: {
    tina: {
      mediaRoot: "uploads",
      publicFolder: "public"
    }
  },
  schema: {
    collections: [
      // 1. GLOBAL BRAND & CONTACT
      {
        name: "global",
        label: "Global Settings",
        path: "content/global",
        format: "json",
        ui: {
          global: true,
          allowedActions: {
            create: false,
            delete: false
          }
        },
        fields: [
          {
            type: "string",
            name: "brandName",
            label: "Brand Name"
          },
          {
            type: "string",
            name: "wordmark",
            label: "Wordmark (Header / Nav)"
          },
          {
            type: "string",
            name: "tagline",
            label: "Tagline"
          },
          {
            type: "string",
            name: "contactEmail",
            label: "Contact Email"
          },
          {
            type: "string",
            name: "contactPhone",
            label: "Contact Phone"
          },
          {
            type: "string",
            name: "studioLocations",
            label: "Studio Locations (Footer)"
          }
        ]
      },
      // 2. HERO SECTION (HOME PAGE)
      {
        name: "hero",
        label: "Homepage Hero",
        path: "content/hero",
        format: "json",
        ui: {
          allowedActions: {
            create: false,
            delete: false
          }
        },
        fields: [
          {
            type: "string",
            name: "eyebrow",
            label: "Eyebrow Badge"
          },
          {
            type: "string",
            name: "headlineLine1",
            label: "Headline Line 1"
          },
          {
            type: "string",
            name: "headlineLine2",
            label: "Headline Line 2"
          },
          {
            type: "string",
            name: "subcopy",
            label: "Subcopy Paragraph",
            ui: {
              component: "textarea"
            }
          },
          {
            type: "string",
            name: "backgroundVideo",
            label: "Background Video URL (MP4 / Stream)"
          },
          {
            type: "image",
            name: "posterImage",
            label: "Video Fallback Poster Image"
          },
          {
            type: "string",
            name: "primaryCtaText",
            label: "Primary CTA Text"
          },
          {
            type: "string",
            name: "primaryCtaHref",
            label: "Primary CTA Link"
          }
        ]
      },
      ...racingCollections,
      // 5. NEWS DISPATCHES
      {
        name: "news",
        label: "News Dispatches",
        path: "content/news",
        format: "md",
        fields: [
          {
            type: "string",
            name: "title",
            label: "Dispatch Title",
            isTitle: true,
            required: true
          },
          {
            type: "datetime",
            name: "date",
            label: "Publication Date"
          },
          {
            type: "string",
            name: "category",
            label: "Category / Discipline"
          },
          {
            type: "string",
            name: "excerpt",
            label: "Short Excerpt",
            ui: {
              component: "textarea"
            }
          },
          {
            type: "image",
            name: "heroImage",
            label: "Hero Photograph"
          },
          {
            type: "rich-text",
            name: "body",
            label: "Dispatch Content",
            isBody: true
          }
        ]
      },
      // 6. MERCHANDISE CAPSULE
      {
        name: "merch",
        label: "Merch Capsule",
        path: "content/merch",
        format: "json",
        fields: [
          {
            type: "string",
            name: "name",
            label: "Product Name",
            isTitle: true,
            required: true
          },
          {
            type: "number",
            name: "price",
            label: "Price (USD)"
          },
          {
            type: "string",
            name: "category",
            label: "Category"
          },
          {
            type: "string",
            name: "badge",
            label: "Badge (e.g. LIMITED RUN, CORE SPEC)"
          },
          {
            type: "boolean",
            name: "available",
            label: "In Stock / Available"
          },
          {
            type: "image",
            name: "image",
            label: "Primary Image"
          },
          {
            type: "image",
            name: "hoverImage",
            label: "Hover Angle Image"
          },
          {
            type: "string",
            name: "description",
            label: "Product Description",
            ui: {
              component: "textarea"
            }
          },
          {
            type: "string",
            name: "specs",
            label: "Technical Specs",
            list: true
          }
        ]
      },
      // 7. GALLERY & FILMS
      {
        name: "gallery",
        label: "Gallery & Films",
        path: "content/gallery",
        format: "json",
        ui: {
          allowedActions: {
            create: false,
            delete: false
          }
        },
        fields: [
          {
            type: "object",
            name: "films",
            label: "Cinematic Films",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: `${item?.title || "Film"} (${item?.duration || ""})`
              })
            },
            fields: [
              { type: "string", name: "title", label: "Film Title" },
              { type: "string", name: "duration", label: "Duration (e.g. 03:42)" },
              { type: "string", name: "provider", label: "Provider (Vimeo / MP4 / YouTube)" },
              { type: "string", name: "videoUrl", label: "Video URL / Embed Link" },
              { type: "image", name: "poster", label: "Film Poster Preview" },
              { type: "string", name: "description", label: "Description" }
            ]
          },
          {
            type: "object",
            name: "photos",
            label: "Exhibition Photographs",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: item?.title || "Photograph"
              })
            },
            fields: [
              { type: "string", name: "title", label: "Photo Title" },
              { type: "image", name: "image", label: "High-Res Image" },
              { type: "string", name: "category", label: "Category" },
              { type: "string", name: "caption", label: "Caption / Specimen Code" },
              { type: "number", name: "width", label: "Original Width (px)" },
              { type: "number", name: "height", label: "Original Height (px)" }
            ]
          }
        ]
      }
    ]
  }
});
export {
  config_default as default
};
