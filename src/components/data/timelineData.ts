export type timeline = {
  title: string;
  extra: string | null;
  location: string;
  date: string;
  description: string;
  logo: string;
  active: boolean;
  is_exp: string | null;
};

// Experience only — projects live in their own section (see projectData.ts).
// Active (ongoing) roles come first, so the "now" rows sit together at the top.
// Titles are written the way they show: lowercase, keeping a company's own capitals.
export const timelineData: timeline[] = [
  {
    title: "founder @ onda",
    active: true,
    extra: null,
    location: "Irvine, CA",
    date: "March 2026 - Current",
    description:
      "Leading a 9-person team building onda, an app for finding and joining spontaneous meetups nearby.",
    logo: "/logos/onda-icon.svg",
    is_exp: null,
  },
  {
    title: "sde intern @ amazon music",
    active: false,
    extra: null,
    location: "Culver City, CA",
    date: "Sept 2026 - Dec 2026",
    description:
      "Built a new data service for podcasts, and an AI agent that works with other internal services.",
    logo: "/logos/amazon-music.png",
    is_exp: "https://www.amazon.jobs/",
  },
  {
    title: "swe intern @ equus compute solutions",
    active: false,
    extra: null,
    location: "Industry, CA",
    date: "June 2026 - Sept 2026",
    description:
      "Built a fault-tolerant pipeline for hardware test logs, running across thousands of machines.",
    logo: "/logos/equus.jpeg",
    is_exp: null,
  },
  {
    title: "swe intern @ koderAI",
    active: false,
    extra: null,
    location: "Irvine, CA",
    date: "June 2025 - Sept 2025",
    description:
      "Built backend services for AI logging and prompt workflows, and an automated Android build pipeline.",
    logo: "/logos/koderAI.png",
    is_exp: "https://koder.com/",
  },
];

/** The label at the left of a row: "now" for a current role, else the year it started. */
export const whenLabel = (entry: Pick<timeline, "active" | "date">): string =>
  entry.active ? "now" : entry.date.match(/\d{4}/)?.[0] ?? "";
