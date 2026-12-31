// Race-team roles and disciplines, not claims of real affiliations.

export interface FacultyAward {
  id: string;
  name: string;
}

export const FACULTY_AWARDS: FacultyAward[] = [
  { id: "01", name: "Race engineering" },
  { id: "02", name: "Driving & development" },
  { id: "03", name: "Race strategy" },
  { id: "04", name: "Mechanical preparation" },
  { id: "05", name: "Performance analysis" },
  { id: "06", name: "Production & logistics" },
  { id: "07", name: "Creative direction" },
  { id: "08", name: "Trackside photography" },
];
