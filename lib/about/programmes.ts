// Accordion content outlining the engineering principles behind the concept.

export interface AcademicProgramme {
  id: string;
  name: string;
  admission?: string;
  duration?: string;
  eligibility?: string;
  internships?: string;
  description: string;
  example?: string;
}

export const ACADEMIC_PROGRAMMES: AcademicProgramme[] = [
  {
    id: "aerodynamics",
    name: "Aerodynamics",
    admission: "Balance & stability",
    description:
      "Shape the airflow around the car to complement mechanical grip. The objective is a predictable platform that allows the driver to build confidence, not simply a headline downforce figure.",
    example: "Compare aero balance across different ride heights and corner conditions.",
  },
  {
    id: "chassis",
    name: "Chassis & dynamics",
    admission: "Mechanical balance",
    description:
      "The chassis is the driver’s connection to the surface. Suspension geometry, damping and compliance are considered as a system, with the emphasis on communicating clearly what the car is doing.",
  },
  {
    id: "powertrain",
    name: "Powertrain",
    admission: "Efficiency & delivery",
    description:
      "Usable power, controlled temperatures and reliable operation matter over a race distance. A well-integrated powertrain makes a car easier to drive and easier to keep in its operating window.",
  },
  {
    id: "materials",
    name: "Materials & fabrication",
    admission: "Precision & durability",
    description:
      "Each surface and fastening point needs a reason to exist. Material selection balances weight, strength, inspection, serviceability and the reality of intensive track use.",
  },
  {
    id: "telemetry",
    name: "Data & telemetry",
    admission: "Measurement & feedback",
    description:
      "Track data gives context to the driver’s experience. Looking at repeatable patterns instead of isolated numbers helps engineers make useful changes and understand their consequences.",
  },
  {
    id: "human",
    name: "Human performance",
    admission: "Clarity & confidence",
    description:
      "The driver, the engineers and the pit crew must share a clear picture of the task at hand. Good systems reduce cognitive load and leave more attention for the decisions that matter.",
  },
];
