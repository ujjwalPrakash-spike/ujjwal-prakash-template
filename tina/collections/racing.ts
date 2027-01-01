// Editable commercial motorsport collections shared by the Tina admin.
import type { Collection } from "tinacms";

const singleton = { allowedActions: { create: false, delete: false } };

export const racingCollections: Collection[] = [
  {
    name: "racingProgramme", label: "Racing programme", path: "content/racing-programme", format: "json", ui: singleton,
    fields: [
      { type: "string", name: "name", label: "Team name", required: true },
      { type: "string", name: "description", label: "Programme introduction", required: true, ui: { component: "textarea" } },
      { type: "boolean", name: "demoMode", label: "Show example-content disclosure", description: "Turn off only once the example entries, results, photos and partnership offers have been replaced." },
    ],
  },
  {
    name: "raceEvents", label: "Calendar & race results", path: "content/race-events", format: "json",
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
      { type: "object", name: "results", label: "Car results", list: true,
        ui: { itemProps: (item) => ({ label: item?.carNumber ? `Car #${item.carNumber}` : "New result" }) },
        fields: [
          { type: "string", name: "carNumber", label: "Car number", required: true },
          { type: "string", name: "drivers", label: "Drivers (names)", required: true },
          { type: "string", name: "finishStatus", label: "Finish status", required: true, options: [{ label: "Finished", value: "finished" }, { label: "DNF", value: "dnf" }, { label: "DNS", value: "dns" }, { label: "DSQ", value: "dsq" }] },
          { type: "number", name: "overallPosition", label: "Overall finishing position" },
          { type: "number", name: "classPosition", label: "Class finishing position" },
          { type: "number", name: "points", label: "Championship points" },
        ],
      },
    ],
  },
  {
    name: "car", label: "Race cars", path: "content/car", format: "json",
    fields: [
      { type: "string", name: "modelName", label: "Car model", isTitle: true, required: true },
      { type: "string", name: "giantTitle", label: "Display name", required: true },
      { type: "string", name: "number", label: "Car number", required: true },
      { type: "string", name: "badge", label: "Class / discipline" },
      { type: "string", name: "description", label: "Car description", required: true, ui: { component: "textarea" } },
      { type: "image", name: "carCutoutImage", label: "Car photo or cutout" },
      { type: "string", name: "imageAlt", label: "Photo description" },
      { type: "object", name: "specs", label: "Specifications", list: true,
        ui: { itemProps: (item) => ({ label: item?.label || "Specification" }) },
        fields: [
          { type: "string", name: "label", label: "Label", required: true },
          { type: "string", name: "value", label: "Value", required: true },
          { type: "string", name: "unit", label: "Unit (optional)" },
        ],
      },
    ],
  },
  {
    name: "drivers", label: "Driver line-up", path: "content/drivers", format: "json",
    fields: [
      { type: "string", name: "name", label: "Driver name", isTitle: true, required: true },
      { type: "string", name: "number", label: "Car number", required: true },
      { type: "string", name: "nationality", label: "Nationality" },
      { type: "string", name: "role", label: "Driver role" },
      { type: "image", name: "image", label: "Driver portrait" },
      { type: "string", name: "imageAlt", label: "Photo description" },
      { type: "string", name: "bio", label: "Driver biography", ui: { component: "textarea" } },
      { type: "object", name: "stats", label: "Profile highlights", list: true,
        ui: { itemProps: (item) => ({ label: item?.label || "Highlight" }) },
        fields: [
          { type: "string", name: "label", label: "Label", required: true },
          { type: "string", name: "value", label: "Value", required: true },
        ],
      },
    ],
  },
  {
    name: "partnerships", label: "Partnerships & sponsors", path: "content/partnerships", format: "json", ui: singleton,
    fields: [
      { type: "string", name: "headline", label: "Headline", required: true },
      { type: "string", name: "introduction", label: "Introduction", required: true, ui: { component: "textarea" } },
      { type: "string", name: "email", label: "Partnership enquiry email" },
      { type: "object", name: "partners", label: "Current partners", list: true,
        ui: { itemProps: (item) => ({ label: item?.name || "Partner" }) },
        fields: [
          { type: "string", name: "name", label: "Partner name", required: true },
          { type: "string", name: "category", label: "Partner category", required: true },
          { type: "image", name: "logo", label: "Approved partner logo" },
          { type: "string", name: "website", label: "Partner website" },
        ],
      },
      { type: "object", name: "opportunities", label: "Available partnership opportunities", list: true,
        ui: { itemProps: (item) => ({ label: item?.title || "Opportunity" }) },
        fields: [
          { type: "string", name: "title", label: "Title", required: true },
          { type: "string", name: "description", label: "Description", required: true, ui: { component: "textarea" } },
          { type: "string", name: "benefits", label: "Potential benefits", list: true },
        ],
      },
    ],
  },
];
