export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  date: string;
  description: string;
  tags?: string[];
  type: "club" | "leadership" | "organization";
}

export const experiences: ExperienceItem[] = [
  {
    id: "hackslash",
    organization: "Hackslash Club",
    role: "Hackathon Organizer",
    date: "[Add Date]",
    description:
      "Organized and conducted a hackathon through the Hackslash Club, contributing to the planning and execution of the event.",
    tags: ["Event Planning", "Team Coordination", "Technical Operations"],
    type: "club",
  },
  {
    id: "sankalp",
    organization: "Sankalp Club",
    role: "Core Member",
    date: "[Add Date]",
    description:
      "Core member contributing to club activities, coordination, and execution of initiatives.",
    tags: ["Club Initiatives", "Execution", "Collaboration"],
    type: "club",
  },
];
