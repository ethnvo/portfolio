export type timeline = {
  title: string;
  extra: string | null;
  location: string;
  date: string;
  description: string;
  logo: string;
  active: boolean;
  is_exp: string | null;
  // Which rail the row hangs on: onda's own, or the one for everything else.
  lane: "onda" | "work";
  // A row from before onda existed that led to it: its rail is dashed.
  seed?: boolean;
};

// Newest start first, so onda's rail runs alongside the internships it
// overlapped and then, dashed, back to the hackathon where it started.
// The other hackathons live in their own section (see projectData.ts).
// Titles, dates and places are facts, so they are properly cased. (Lowercase is
// kept for the site's own voice: the greeting, the nav, labels and buttons.)
export const timelineData: timeline[] = [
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
    lane: "work",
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
    lane: "work",
  },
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
    lane: "onda",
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
    lane: "work",
  },
  {
    title: "Plus1 at LA Hacks",
    active: false,
    extra: null,
    location: "Los Angeles, CA",
    date: "Apr 2025",
    description:
      "A weekend hackathon build that became the first version of onda.",
    logo: "/logos/plus1.png",
    is_exp: "https://devpost.com/software/plus1-ypledt",
    lane: "onda",
    seed: true,
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Mar 2026" → a month count, so two dates can be compared. Null for "Present". */
export const monthIndex = (when: string): number | null => {
  const m = when.trim().match(/^([A-Z][a-z]{2}) (\d{4})$/);
  if (!m || !MONTHS.includes(m[1])) return null;
  return Number(m[2]) * 12 + MONTHS.indexOf(m[1]);
};

/** The first and last month of a row's dates ("Apr 2025" is one month). */
export const span = (date: string): [number | null, number | null] => {
  const [from, to = from] = date.split(" - ");
  return [monthIndex(from), monthIndex(to)];
};

/** "Dec 2026": the month a date falls in. */
export const monthLabel = (d: Date): string =>
  `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

/** How long a current role has run, counting this month: "10 months". */
export const runLength = (date: string, today: Date): string => {
  const [from] = span(date);
  if (from === null) return "";
  const n = today.getFullYear() * 12 + today.getMonth() - from + 1;
  return n === 1 ? "1 month" : `${n} months`;
};
