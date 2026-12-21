// The timeline: a month grid on top (school, what you were building, and
// work, one row each) and the same entries written out underneath.
//
// Each entry is drawn as one or more runs of months. A run's months are
// 0-11 (Jan-Dec); "now" runs to the current month.

export type Lane = "school" | "building" | "work";
export type Run = { year: number; lane: Lane; from: number; to: number | "now" };
export type Hack = { name: string; event: string; note: string | null; link: string | null };
export type Course = { code: string; name: string };

export type timeline = {
  id: string;
  title: string;
  location: string | null;
  date: string;
  description: string | null;
  logo: string | null; // null: drawn as hackathon dots
  tint: string; // the soft colour of its squares
  active: boolean;
  is_exp: string | null;
  runs: Run[];
  hacks?: Hack[];
  // Classes by quarter ("Fall 2025"), shown on a school square: on hover,
  // or in this entry when a square is tapped. Major classes only.
  courses?: Record<string, Course[]>;
};

// Newest start first, the order of the list. Titles, dates and places are
// facts, so they are properly cased; the site's own voice stays lowercase.
export const timelineData: timeline[] = [
  {
    id: "amazon",
    title: "SDE Intern at Amazon Music",
    location: "Culver City, CA",
    date: "Sep 2026 - Dec 2026",
    description:
      "Built a new data service for podcasts, and an AI agent that works with other internal services.",
    logo: "/logos/amazon-music.png",
    tint: "#cdf3f5",
    active: false,
    is_exp: "https://music.amazon.com/",
    runs: [{ year: 2026, lane: "work", from: 8, to: 11 }],
  },
  {
    id: "equus",
    title: "SWE Intern at Equus Compute Solutions",
    location: "Industry, CA",
    date: "Jun 2026 - Sep 2026",
    description:
      "Built a fault-tolerant pipeline for hardware test logs, running across thousands of machines.",
    logo: "/logos/equus.png",
    tint: "#efe2b8",
    active: false,
    is_exp: null,
    // September is drawn as Amazon's, so each square is one thing.
    runs: [{ year: 2026, lane: "work", from: 5, to: 7 }],
  },
  {
    id: "onda",
    title: "Founder at onda",
    location: "Irvine, CA",
    date: "Mar 2026 - Present",
    description:
      "Leading a 9-person team building onda, an app for finding and joining spontaneous meetups nearby.",
    logo: "/logos/onda.png",
    tint: "#ffd1e5",
    active: true,
    is_exp: null,
    // Planned through graduation, June 2027; months still ahead are outlined.
    runs: [
      { year: 2026, lane: "building", from: 2, to: 11 },
      { year: 2027, lane: "building", from: 0, to: 5 },
    ],
  },
  {
    id: "koder",
    title: "SWE Intern at koderAI",
    location: "Irvine, CA",
    date: "Jun 2025 - Sep 2025",
    description:
      "Built backend services for AI logging and prompt workflows, and an automated Android build pipeline.",
    logo: "/logos/koderAI.png",
    tint: "#e2dbf7",
    active: false,
    is_exp: "https://koder.com/",
    runs: [{ year: 2025, lane: "work", from: 5, to: 8 }],
  },
  {
    id: "hacks",
    title: "4 hackathons",
    location: null,
    date: "Apr 2025 - May 2025",
    description:
      "Weekend builds, each finished in a day or two. Plus1 became the first version of onda.",
    logo: null,
    tint: "transparent",
    active: false,
    is_exp: null,
    runs: [{ year: 2025, lane: "building", from: 3, to: 4 }],
    hacks: [
      { name: "Plus1", event: "LA Hacks", note: "became onda", link: "https://devpost.com/software/plus1-ypledt" },
      { name: "auther", event: "VenusHacks", note: "1st · Best Female Empowerment", link: "https://devpost.com/software/auther" },
      { name: "AWSpeak", event: "AWS CloudHacks", note: "Top 5 Finalist", link: "https://devpost.com/software/awspeak" },
      { name: "AutoFeeder", event: "BitHacks", note: null, link: null },
    ],
  },
  {
    id: "uci",
    title: "B.S. Software Engineering at UC Irvine",
    location: "Irvine, CA",
    date: "Sep 2023 - Jun 2027",
    description: null,
    logo: "/logos/uci.png",
    tint: "#cfe0ee",
    active: false,
    is_exp: null,
    // In class: the school year, not summers, and not fall 2026 (at Amazon).
    runs: [
      { year: 2023, lane: "school", from: 8, to: 11 },
      { year: 2024, lane: "school", from: 0, to: 5 },
      { year: 2024, lane: "school", from: 8, to: 11 },
      { year: 2025, lane: "school", from: 0, to: 5 },
      { year: 2025, lane: "school", from: 8, to: 11 },
      { year: 2026, lane: "school", from: 0, to: 5 },
      { year: 2027, lane: "school", from: 0, to: 5 },
    ],
    // Official titles from the UCI General Catalogue 2026-27, under today's
    // codes (IN4MATX 43, 113 and 115 are now SWE 43, 113 and 115).
    courses: {
      "Fall 2023": [
        { code: "I&C SCI 32A", name: "Python Programming and Libraries (Accelerated)" },
        { code: "MATH 2B", name: "Single-Variable Calculus II" },
      ],
      "Winter 2024": [
        { code: "I&C SCI 33", name: "Intermediate Programming" },
        { code: "SWE 43", name: "Introduction to Software Engineering" },
        { code: "I&C SCI 6B", name: "Boolean Logic and Discrete Structures" },
      ],
      "Spring 2024": [
        { code: "I&C SCI 45C", name: "Programming in C/C++ as a Second Language" },
        { code: "MATH 3A", name: "Introduction to Linear Algebra" },
      ],
      "Fall 2024": [{ code: "I&C SCI 6D", name: "Discrete Mathematics for Computer Science" }],
      "Winter 2025": [
        { code: "I&C SCI 45J", name: "Programming in Java as a Second Language" },
        { code: "STATS 67", name: "Introduction to Probability and Statistics for Computer Science" },
      ],
      "Spring 2025": [
        { code: "I&C SCI 46", name: "Data Structure Implementation and Analysis" },
        { code: "I&C SCI 51", name: "Introductory Computer Organization" },
      ],
      "Fall 2025": [
        { code: "COMPSCI 143A", name: "Principles of Operating Systems" },
        { code: "COMPSCI 132", name: "Computer Networks" },
      ],
      "Winter 2026": [
        { code: "COMPSCI 161", name: "Design and Analysis of Algorithms" },
        { code: "COMPSCI 141", name: "Concepts in Programming Languages" },
        { code: "IN4MATX 133", name: "User Interaction Software" },
      ],
      "Spring 2026": [
        { code: "COMPSCI 122A", name: "Introduction to Data Management" },
        { code: "SWE 113", name: "Requirements Analysis and Engineering" },
        { code: "SWE 115", name: "Software Testing, Analysis, and Quality Assurance" },
        { code: "IN4MATX 143", name: "Information Visualization" },
      ],
      "Winter 2027": [
        { code: "IN4MATX 191A", name: "Senior Design Project" },
        { code: "SWE 122", name: "Software Design: Structure and Implementation" },
        { code: "IN4MATX 131", name: "Human Computer Interaction" },
        { code: "I&C SCI 139W", name: "Critical Writing on Information Technology" },
      ],
      "Spring 2027": [
        { code: "IN4MATX 191B", name: "Senior Design Project" },
        { code: "SWE 121", name: "Software Design: Applications" },
        { code: "SWE 124", name: "Internet Applications Engineering" },
        { code: "IN4MATX 151", name: "Project Management" },
      ],
    },
  },
];

export const LANES: Lane[] = ["school", "building", "work"];
export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** A month as one number, so two can be compared: year * 12 + month (0-11). */
export const at = (year: number, month: number): number => year * 12 + month;
export const thisMonth = (today: Date): number => at(today.getFullYear(), today.getMonth());

/** The quarter a school month falls in: "Fall 2025". Summer is null. */
export const quarterOf = (year: number, month: number): string | null =>
  month >= 8 ? `Fall ${year}` : month <= 2 ? `Winter ${year}` : month <= 5 ? `Spring ${year}` : null;

export type Span = { id: string; lane: Lane; year: number; from: number; to: number };

/** Every run as plain months, a "now" run cut into one span per year up to today. */
export const spans = (entries: timeline[], today: Date): Span[] =>
  entries.flatMap((entry) =>
    entry.runs.flatMap(({ year, lane, from, to }) => {
      if (to !== "now") return [{ id: entry.id, lane, year, from, to }];
      const out: Span[] = [];
      for (let y = year, f = from; at(y, f) <= thisMonth(today); y++, f = 0) {
        out.push({ id: entry.id, lane, year: y, from: f, to: y === today.getFullYear() ? today.getMonth() : 11 });
      }
      return out;
    })
  );
