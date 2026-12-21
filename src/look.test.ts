import { describe, expect, it } from "vitest";
import css from "./index.css?raw";
import tailwind from "../tailwind.config.js?raw";

// jsdom lays nothing out and reads no stylesheet, so these tests read the
// source instead. They hold the decisions about the look that no other test
// here can see. A change to one of them is a change to the design: make it on
// purpose, and change the test with it.
const components = import.meta.glob<string>("./**/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});

const rules = css.replace(/\/\*[\s\S]*?\*\//g, ""); // the stylesheet without its comments

// The colour roles of one theme, by name.
const roles = (selector: string): Record<string, string> => {
  const from = rules.indexOf(`${selector} {`);
  const block = rules.slice(from, rules.indexOf("}", from));
  return Object.fromEntries(
    Array.from(block.matchAll(/--([\w-]+):\s*([^;]+);/g), ([, name, value]) => [
      name,
      value,
    ])
  );
};
const light = roles(":root");
const dark = roles(':root[data-theme="dark"]');

const MIST = "#e6edef";
const INK = "#0e1211";

// Full size on a desktop screen read as zoomed in; three quarters is what
// looked natural. One number on the root sets it, and it only reaches lengths
// written in rem, em or vw.
describe("the size of the page", () => {
  it("is three quarters from tablet width up, and full size on phones", () => {
    expect(rules).toMatch(/html\s*{\s*font-size:\s*100%;/);
    expect(rules).toMatch(
      /@media \(min-width: 768px\)\s*{\s*html\s*{\s*font-size:\s*75%;/
    );
  });

  // The banner artwork is the exception: it is a picture of a fixed size.
  it("reaches every length in the components", () => {
    const fixed = Object.entries(components)
      .filter(([file]) => !/Banner\.tsx$|\.test\.tsx$/.test(file))
      .flatMap(([file, source]) =>
        (source.match(/\[[^\]\s]*\dpx[^\]\s]*\]/g) ?? []).map(
          (size) => `${file} ${size}`
        )
      );
    expect(Object.keys(components)).toContain("./components/About.tsx");
    expect(fixed).toEqual([]);
  });

  // What is left in pixels: the width where the layout changes, the
  // hairlines (rules, borders, underlines, the timeline rail and its nodes),
  // the focus ring and its gap, and the radius that means "fully round".
  it("reaches every length in the stylesheet, bar the lines that must stay sharp", () => {
    const fixed = new Set(rules.match(/[\d.]+px/g));
    expect([...fixed].sort()).toEqual([
      "1.5px",
      "1px",
      "2px",
      "3px",
      "768px",
      "9999px",
    ]);
  });
});

describe("the colours", () => {
  // The page is two layers: the frame, and a sheet of paper laid over it.
  // One flat colour from top to bottom read as unfinished.
  it.each([
    ["light", light],
    ["dark", dark],
  ])("%s mode lays the sheet on a frame of another colour", (_mode, theme) => {
    expect(theme.frame).toBeTruthy();
    expect(theme.calm).toBeTruthy();
    expect(theme.calm).not.toBe(theme.frame);
  });

  it("light mode is a pale mist, not the old bright sky, and dark mode is ink", () => {
    expect(light.frame).toBe(MIST);
    expect(dark.frame).toBe(INK);
    expect(rules).not.toContain("#8ee0f0");
  });

  // The artwork is mist. Laid on a mist page its edges cannot be seen.
  it("the banner tool lays the artwork on a ground of another colour", () => {
    expect(components["./components/Banner.tsx"]).toContain("bg-bench");
    expect(tailwind).toContain('bench: "var(--bench)"');
    for (const theme of [light, dark]) {
      expect(theme.bench).toBeTruthy();
      expect(theme.bench).not.toBe(MIST);
    }
  });
});
