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
// Titles, dates and places are facts, so they are properly cased. (Lowercase is
// kept for the site's own voice: the greeting, the nav, labels and buttons.)
export const timelineData: timeline[] = [
  {
    title: "Founder at onda",
    active: true,
    extra: null,
    location: "Irvine, CA",
    date: "Mar 2026 - Present",
    description:
      "Leading a 9-person team building onda, an app for finding and joining spontaneous meetups nearby.",
    logo: "/logos/onda.png",
    is_exp: null,
  },
  {
    title: "SDE Intern at Amazon Music",
    active: false,
    extra: null,
    location: "Culver City, CA",
    date: "Sep 2026 - Dec 2026",
    description:
      "Built a new data service for podcasts, and an AI agent that works with other internal services.",
    logo: "/logos/amazon-music.png",
    is_exp: "https://music.amazon.com/",
  },
  {
    title: "SWE Intern at Equus Compute Solutions",
    active: false,
    extra: null,
    location: "Industry, CA",
    date: "Jun 2026 - Sep 2026",
    description:
      "Built a fault-tolerant pipeline for hardware test logs, running across thousands of machines.",
    logo: "/logos/equus.png",
    is_exp: null,
  },
  {
    title: "SWE Intern at koderAI",
    active: false,
    extra: null,
    location: "Irvine, CA",
    date: "Jun 2025 - Sep 2025",
    description:
      "Built backend services for AI logging and prompt workflows, and an automated Android build pipeline.",
    logo: "/logos/koderAI.png",
    is_exp: "https://koder.com/",
  },
];

/** The label at the left of a row: "now" for a current role, else the year it started. */
export const whenLabel = (entry: Pick<timeline, "active" | "date">): string =>
  entry.active ? "now" : entry.date.match(/\d{4}/)?.[0] ?? "";
