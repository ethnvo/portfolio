import { describe, expect, it, vi } from "vitest";
import { act, render, screen, within } from "@testing-library/react";
import App from "./App";

// What the site has to keep saying, written out here on purpose: these tests
// fail when a role, a project or a link goes missing from the data files.
const roles = [
  {
    title: "SDE Intern at Amazon Music",
    meta: "Sep 2026 – Dec 2026 · Culver City, CA",
    link: "https://music.amazon.com/",
    says: "Built a new data service for podcasts, and an AI agent that works with other internal services.",
  },
  {
    title: "SWE Intern at Equus Compute Solutions",
    meta: "Jun 2026 – Sep 2026 · Industry, CA",
    link: null,
    says: "Built a fault-tolerant pipeline for hardware test logs, running across thousands of machines.",
  },
  {
    title: "Founder at onda",
    meta: "Mar 2026 – Present · Irvine, CA",
    link: null,
    says: "Leading a 9-person team building onda, an app for finding and joining spontaneous meetups nearby.",
  },
  {
    title: "SWE Intern at koderAI",
    meta: "Jun 2025 – Sep 2025 · Irvine, CA",
    link: "https://koder.com/",
    says: "Built backend services for AI logging and prompt workflows, and an automated Android build pipeline.",
  },
  {
    title: "4 hackathons",
    meta: "Apr 2025 – May 2025",
    link: null,
    says: "Weekend builds, each finished in a day or two. Plus1 became the first version of onda.",
  },
  {
    title: "B.S. Software Engineering at UC Irvine",
    meta: "Sep 2023 – Jun 2027 · Irvine, CA",
    link: null,
    says: "",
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
    title: "Plus1 (Flutter MVP)",
    event: "LAHacks 2025",
    award: null,
    stack: "Flutter, Dart, Google Firebase",
    link: "https://devpost.com/software/plus1-ypledt",
    picture: "/logos/plus1.svg",
    says: "The original MVP of onda: find or start real-time meetups, like study sessions or lunch hangouts.",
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
    expect(screen.queryByRole("heading", { level: 2, name: /hackathons/i })).toBeNull();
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

  it("lists every entry with when, where and what, newest start first", () => {
    render(<App />);
    const rows = within(
      screen.getByRole("list", { name: "timeline" })
    ).getAllByRole("listitem", { name: (_, el) => el.parentElement?.getAttribute("aria-labelledby") === "timeline" });
    expect(
      rows.map((row) => text(within(row).getByRole("heading", { level: 3 })))
    ).toEqual(roles.map((role) => role.title));

    roles.forEach((role, i) => {
      const row = within(rows[i]);
      // Only the current role is marked "now".
      if (role.title === "Founder at onda") expect(row.getByText("now")).toBeTruthy();
      else expect(row.queryByText("now"), role.title).toBeNull();
      expect(text(rows[i]), role.title).toContain(role.meta);
      expect(text(rows[i]), role.title).toContain(role.says);
      const link = within(rows[i].querySelector("h3")!).queryByRole("link");
      expect(link?.getAttribute("href") ?? null, role.title).toBe(role.link);
      if (link) {
        expect(link.getAttribute("target")).toBe("_blank");
        expect(link.getAttribute("rel")).toBe("noopener noreferrer");
      }
    });
  });

  it("names the hackathons, with Plus1 as the start of onda", () => {
    render(<App />);
    const row = document.getElementById("tl-hacks")!;
    const names = [...row.querySelectorAll(".hacks li")].map((li) => text(li));
    expect(names).toEqual([
      "Plus1LA Hacks · became onda",
      "autherVenusHacks · 1st · Best Female Empowerment",
      "AWSpeakAWS CloudHacks · Top 5 Finalist",
      "AutoFeederBitHacks",
    ]);
    for (const a of row.querySelectorAll(".hacks a")) {
      expect(a.getAttribute("target")).toBe("_blank");
      expect(a.getAttribute("rel")).toBe("noopener noreferrer");
    }
  });

  it("draws a month grid: a school row every year, building and work rows only when there was any", () => {
    render(<App />);
    const grid = screen.getByRole("group", { name: "timeline by month" });
    const years = [...grid.querySelectorAll(".tl-yr:not(.tl-head)")].map((yr) => [
      yr.querySelector(".tl-yr-n")!.textContent,
      yr.querySelectorAll(".tl-r").length,
    ]);
    expect(years).toEqual([
      ["2023", 1],
      ["2024", 1],
      ["2025", 3],
      ["2026", 3],
      ["2027", 2],
    ]);
    // No squares before school started or after it ends.
    const first = grid.querySelectorAll(".tl-yr:not(.tl-head)")[0];
    expect(first.querySelectorAll(".sq-e")).toHaveLength(4);
    const lastYear = grid.querySelectorAll(".tl-yr:not(.tl-head)")[4];
    expect(lastYear.querySelectorAll(".sq-e")).toHaveLength(12);
    // onda runs on to graduation, drawn ahead of today in outline.
    const onda = within(lastYear as HTMLElement).getByRole("button", { name: /^Founder at onda/ });
    expect(onda.querySelectorAll(".sq.ahead")).toHaveLength(6);
  });

  it("shows each logo once, on the first square of its entry", () => {
    render(<App />);
    const grid = screen.getByRole("group", { name: "timeline by month" });
    const logos = [...grid.querySelectorAll(".sq img")].map((img) => img.getAttribute("src"));
    expect(logos.sort()).toEqual([
      "/logos/amazon-music.png",
      "/logos/equus.png",
      "/logos/koderAI.png",
      "/logos/onda.png",
      "/logos/uci.png",
    ]);
    // UC Irvine's is on its very first month, Sep 2023.
    const first = grid.querySelector(".tl-yr:not(.tl-head) .sq img");
    expect(first?.getAttribute("src")).toBe("/logos/uci.png");
  });

  it("keeps each school quarter's classes on its squares, and lists them when one is tapped", async () => {
    render(<App />);
    const grid = screen.getByRole("group", { name: "timeline by month" });
    const fall25 = [...grid.querySelectorAll<HTMLElement>('[data-q="Fall 2025"]')];
    expect(fall25).toHaveLength(4); // Sep to Dec
    expect(text(fall25[0].querySelector(".tip"))).toBe(
      "Fall 2025COMPSCI 143A Principles of Operating SystemsCOMPSCI 132 Computer Networks"
    );
    // Only school squares carry classes; none in the summer.
    expect(grid.querySelectorAll(".tip")).toHaveLength(grid.querySelectorAll("[data-q]").length);
    expect(grid.querySelector('[data-q^="Summer"]')).toBeNull();

    const uci = document.getElementById("tl-uci")!;
    expect(uci.querySelector(".term")).toBeNull();
    await act(async () => fall25[1].click());
    expect(text(uci.querySelector(".term"))).toBe(
      "Fall 2025COMPSCI 143A Principles of Operating SystemsCOMPSCI 132 Computer Networks"
    );
    // Another quarter swaps the list; the same one again lets it go.
    await act(async () => grid.querySelector<HTMLElement>('[data-q="Winter 2027"]')!.click());
    expect(text(uci.querySelector(".term .meta"))).toBe("Winter 2027");
    await act(async () => grid.querySelector<HTMLElement>('[data-q="Winter 2027"]')!.click());
    expect(uci.querySelector(".term")).toBeNull();
  });

  it("picks an entry when its block is tapped, and lets it go on a second tap", async () => {
    render(<App />);
    const grid = screen.getByRole("group", { name: "timeline by month" });
    const equus = within(grid).getByRole("button", { name: /^SWE Intern at Equus/ });
    expect(equus.getAttribute("aria-controls")).toBe("tl-equus");
    await act(async () => equus.click());
    expect(equus.getAttribute("aria-pressed")).toBe("true");
    expect(document.getElementById("tl-equus")!.className).toContain("is-on");
    expect(grid.className).toContain("picking");
    await act(async () => equus.click());
    expect(equus.getAttribute("aria-pressed")).toBe("false");
    expect(grid.className).not.toContain("picking");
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
