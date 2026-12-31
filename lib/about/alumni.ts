// Race programme disciplines presented as a compact editorial index.

export interface NotableAlumnus {
  id: string;
  name: string;
  role: string;
}

export const NOTABLE_ALUMNI: NotableAlumnus[] = [
  { id: "01", name: "Circuit familiarisation", role: "Understand the layout, surface and rhythm before refining pace." },
  { id: "02", name: "Baseline setup", role: "Establish a repeatable reference for the weekend." },
  { id: "03", name: "Free practice", role: "Gather feedback and compare the effect of small changes." },
  { id: "04", name: "Qualifying", role: "Find a clear operating window for a short run." },
  { id: "05", name: "Stint planning", role: "Balance consistency, traffic, conditions and endurance." },
  { id: "06", name: "Pit operations", role: "Make every stop a coordinated sequence of checks and tasks." },
  { id: "07", name: "Race communication", role: "Keep the driver and pit wall working from a shared picture." },
  { id: "08", name: "Post-session review", role: "Connect timing, telemetry and driver observations." },
  { id: "09", name: "Reliability checks", role: "Examine the car systematically after each demanding session." },
  { id: "10", name: "Continuous development", role: "Carry forward the observations worth testing again." },
];
