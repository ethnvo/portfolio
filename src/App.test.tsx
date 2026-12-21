import { describe, expect, it, vi } from "vitest";
import { act, render, screen, within } from "@testing-library/react";
import App from "./App";

// What the site has to keep saying, written out here on purpose: these tests
// fail when a role, a project or a link goes missing from the data files.
const roles = [
  {
    when: "2026",
    title: "SDE Intern at Amazon Music",
    meta: "Sep 2026 – Dec 2026 · Culver City, CA",
    link: "https://music.amazon.com/",
    says: "Built a new data service for podcasts, and an AI agent that works with other internal services.",
  },
  {
    when: "2026",
    title: "SWE Intern at Equus Compute Solutions",
    meta: "Jun 2026 – Sep 2026 · Industry, CA",
    link: null,
    says: "Built a fault-tolerant pipeline for hardware test logs, running across thousands of machines.",
  },
  {
    when: "now",
    title: "Founder at onda",
    meta: "Mar 2026 – Present · Irvine, CA",
    link: null,
    says: "Leading a 9-person team building onda, an app for finding and joining spontaneous meetups nearby.",
  },
  {
    when: "2025",
    title: "SWE Intern at koderAI",
    meta: "Jun 2025 – Sep 2025 · Irvine, CA",
    link: "https://koder.com/",
    says: "Built backend services for AI logging and prompt workflows, and an automated Android build pipeline.",
  },
  {
    when: "2025",
    title: "Plus1 at LA Hacks",
    meta: "Apr 2025 · Los Angeles, CA",
    link: "https://devpost.com/software/plus1-ypledt",
    says: "A weekend hackathon build that became the first version of onda.",
  },
];

const work = [
  {
    title: "auther",
    event: "VenusHacks 2025",
    award: "1st · Best Female Empowerment",
    stack: "React, Next.js, Typescript, Django, Python, TailwindCSS",
    link: "https://devpost.com/software/auther",
    picture: "/logos/auther500.png",
    says: "A platform that puts women-led research front and center and amplifies often-overlooked voices.",
  },
  {
    title: "AWSpeak",
    event: "AWS CloudHacks 2025",
    award: "Top 5 Finalist",
    stack: "React, Next.js, Typescript, Flask, Amazon Web Services, Python, TailwindCSS",
    link: "https://devpost.com/software/awspeak",
    picture: "/logos/awspeak.jpeg",
    says: "AI mock interviews tailored to a job description, with voice-driven sessions and detailed feedback.",
  },
  {
    title: "AutoFeeder",
    event: "BitHacks 2025",
    award: null,
    stack: "ESP-32, C/C++",
    link: null,
    picture: "/logos/bithacks.png",
    says: "An automatic pet feeder with real-time hardware control and a simple feeding schedule.",
  },
];

const text = (el: Element | null) =>
  (el?.textContent ?? "").replace(/\s+/g, " ").trim();

describe("the page", () => {
  it("opens on the teaser line", () => {
    render(<App />);
    expect(text(screen.getByRole("heading", { level: 1 }))).toBe("i'm ethan");
  });

  it("says who ethan is, with his photo", () => {
    render(<App />);
    const about = document.getElementById("about");
    expect(text(about)).toContain("fullstack & mobile engineer");
    expect(text(about)).toContain(
      "Hi! I'm Ethan Vo, a fourth-year Software Engineering major at UC Irvine."
    );
    expect(text(about)).not.toContain("I thrive under pressure");
    expect(screen.getByRole("img", { name: "Ethan Vo" }).getAttribute("src")).toBe(
      "/headshot.png"
    );
  });

  it("links the nav to sections that exist", () => {
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "sections" });
    const links = within(nav)
      .getAllByRole("link")
      .map((a): [string, string] => [
        a.textContent ?? "",
        a.getAttribute("href") ?? "",
      ]);
    expect(links).toEqual([
      ["ethanvo.dev", "#about"],
      ["about", "#about"],
      ["timeline", "#timeline"],
      ["projects", "#projects"],
    ]);
    for (const [, href] of links) {
      expect(document.getElementById(href.slice(1)), href).not.toBeNull();
    }
  });

  it("calls the work section projects, not hackathons", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { level: 2, name: "projects" })
    ).toBeTruthy();
    expect(screen.queryByRole("heading", { name: /hackathons/i })).toBeNull();
    expect(screen.queryByRole("link", { name: /hackathons/i })).toBeNull();
    expect(document.getElementById("hackathons")).toBeNull();
  });

  it("names every way to reach ethan, each opening in a new tab", () => {
    render(<App />);
    const ways = {
      "explore my cv": "/Ethan Vo Resume F.pdf",
      "contact me": "https://mail.google.com/mail/?view=cm&fs=1&to=ekvo@uci.edu",
      GitHub: "https://github.com/ethnvo/",
      LinkedIn: "https://www.linkedin.com/in/ethnvo/",
    };
    for (const [name, href] of Object.entries(ways)) {
      const link = screen.getByRole("link", { name });
      expect(link.getAttribute("href"), name).toBe(href);
      expect(link.getAttribute("target"), name).toBe("_blank");
      expect(link.getAttribute("rel"), name).toBe("noopener noreferrer");
    }
  });

  it("lists every role with when, where and what, newest start first", () => {
    render(<App />);
    const [nowRow, ...rows] = within(
      screen.getByRole("list", { name: "timeline" })
    ).getAllByRole("listitem");

    // The top of the rail is today: a "now" row with no role of its own.
    expect(within(nowRow).queryByRole("heading")).toBeNull();
    expect(within(nowRow).getByText("now")).toBeTruthy();

    expect(
      rows.map((row) => text(within(row).getByRole("heading", { level: 3 })))
    ).toEqual(roles.map((role) => role.title));

    roles.forEach((role, i) => {
      const row = within(rows[i]);
      // A current role says how long it has run; nothing else says "now".
      expect(row.queryByText("now"), role.title).toBeNull();
      if (role.when === "now") expect(text(rows[i])).toMatch(/\d+ months?/);
      expect(text(rows[i]), role.title).toContain(role.meta);
      expect(text(rows[i]), role.title).toContain(role.says);
      const link = row.queryByRole("link");
      expect(link?.getAttribute("href") ?? null, role.title).toBe(role.link);
      if (link) {
        expect(link.getAttribute("target")).toBe("_blank");
        expect(link.getAttribute("rel")).toBe("noopener noreferrer");
      }
    });
  });

  it("runs onda's rail past the internships it overlapped, dashed back to Plus1", () => {
    render(<App />);
    const rows = within(
      screen.getByRole("list", { name: "timeline" })
    ).getAllByRole("listitem");
    const rails = rows.map((row) =>
      [...row.querySelectorAll(".ln")].map((ln) =>
        [...ln.classList].filter((c) => c !== "ln").join(" ")
      )
    );
    expect(rails).toEqual([
      ["ln-onda ln-down"], // now
      ["ln-onda ln-full", "ln-work ln-down"], // Amazon
      ["ln-onda ln-full", "ln-work ln-up"], // Equus, straight into Amazon
      ["ln-onda ln-up", "ln-onda ln-down ln-dashed"], // onda
      ["ln-onda ln-full ln-dashed"], // koderAI: not joined to Equus
      ["ln-onda ln-up ln-dashed"], // Plus1
    ]);
  });

  it("shows every project with its picture, event, award and write-up, and no tech stack", () => {
    render(<App />);
    const tiles = within(
      screen.getByRole("list", { name: "projects" })
    ).getAllByRole("listitem");
    expect(
      tiles.map((tile) => text(within(tile).getByRole("heading", { level: 3 })))
    ).toEqual(work.map((project) => project.title));

    work.forEach((project, i) => {
      const tile = text(tiles[i]);
      expect(tile, project.title).toContain(project.event);
      expect(tile, project.title).toContain(project.says);
      expect(tile, project.title).not.toContain(project.stack);
      if (project.award) expect(tile).toContain(project.award);
      else expect(tiles[i].querySelector(".award")).toBeNull();
      expect(tiles[i].querySelector("img")?.getAttribute("src")).toBe(
        project.picture
      );
      const link = within(tiles[i]).queryByRole("link");
      expect(link?.getAttribute("href") ?? null, project.title).toBe(
        project.link
      );
      if (link) {
        expect(link.getAttribute("target")).toBe("_blank");
        expect(link.getAttribute("rel")).toBe("noopener noreferrer");
      }
    });
  });

  it("ends after projects: a footer, and no sign-off or message box", () => {
    render(<App />);
    const main = screen.getByRole("main");
    expect(
      within(main)
        .getAllByRole("heading", { level: 2 })
        .map((heading) => heading.textContent)
    ).toEqual(["timeline", "projects"]);
    const footer = screen.getByRole("contentinfo");
    expect(main.nextElementSibling).toBe(footer);
    expect(text(footer)).toContain("© 2027 Ethan Vo");
    expect(document.querySelector("form, input, textarea")).toBeNull();
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(document.body.textContent).not.toMatch(/i'm down/i);
  });
});

describe("the hidden banner tool", () => {
  it("opens at #banner, and the site everywhere else", () => {
    window.location.hash = "#banner";
    render(<App />);
    expect(screen.getByRole("button", { name: "download as png" })).toBeTruthy();
    expect(document.getElementById("banner")).not.toBeNull();
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();

    act(() => {
      window.location.hash = "#about";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(screen.getByRole("heading", { level: 1 })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "download as png" })).toBeNull();
  });
});

// The page is drawn after it loads, so the browser has nothing to scroll to
// when a link names a section. The app finishes the job.
describe("a link straight to a section", () => {
  // Watches where the page is told to scroll: `seen` holds the sections.
  const landings = () => {
    const seen: string[] = [];
    const scroll = vi
      .spyOn(Element.prototype, "scrollIntoView")
      .mockImplementation(function (this: Element) {
        seen.push(this.id);
      });
    return { seen, scroll };
  };

  // The page scrolls smoothly on a click. Arriving is not a click: the
  // reader should start at the section, not watch the page travel to it.
  it("lands on that section at once", () => {
    const { seen, scroll } = landings();
    window.location.hash = "#projects";
    render(<App />);
    expect(seen).toEqual(["projects"]);
    expect(scroll).toHaveBeenCalledWith({ behavior: "instant" });
  });

  it("stays put on a plain visit", () => {
    const { seen } = landings();
    render(<App />);
    expect(seen).toEqual([]);
  });

  it("leaves the banner tool and unknown names alone", () => {
    const { seen } = landings();
    window.location.hash = "#banner";
    render(<App />).unmount();
    window.location.hash = "#nowhere";
    render(<App />);
    expect(seen).toEqual([]);
  });

  it("lands on the section when the banner tool gives way to the site", () => {
    const { seen } = landings();
    window.location.hash = "#banner";
    render(<App />);
    act(() => {
      window.location.hash = "#projects";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(seen).toEqual(["projects"]);
  });
});
