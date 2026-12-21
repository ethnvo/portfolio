import { useState } from "react";
import { getFontEmbedCSS, toPng } from "html-to-image";
import download from "downloadjs";

// The picture itself never changes: LinkedIn's cover size, the site's mist
// and ink. These are set on the element, not through the theme, so the
// banner comes out the same from the light page and the dark one.
const ARTWORK = {
  width: 1584,
  height: 396,
  backgroundColor: "#E6EDEF",
  color: "#0E1211",
};

// The font file inside the Allo rule the image library is about to draw
// with. Null when the rule is missing, or when the library could not fetch
// the file: it leaves the address empty and carries on.
const alloFile = (embedCSS: string) =>
  embedCSS
    .split("@font-face")
    .find((rule) => /font-family:\s*["']?Allo["']?\s*;/.test(rule))
    ?.match(/url\(["']?(data:[^"')]+)/)?.[1] ?? null;

// Whether those bytes are a font the browser can draw with. A server's error
// page is fetched without complaint too.
const isWorkingFont = (file: string) =>
  new FontFace("Allo proof", `url("${file}")`).load().then(
    () => true,
    () => false
  );

// Hidden LinkedIn banner generator. Reachable at /#banner.
// Draws the cover in the site's look (the name and role on the mist frame,
// and a small paper card with the onda logo: "currently building onda") and
// exports it as a PNG at double size. The words stay between x 520 and 1500:
// the profile photo covers the bottom-left, and phones crop both sides.
const Banner = () => {
  const [problem, setProblem] = useState<string | null>(null);

  const exportBanner = async () => {
    const node = document.getElementById("banner");
    if (!node) return;
    setProblem(null);

    try {
      // The picture is not drawn from the Allo this page is showing. The
      // image library fetches its own copy now, and when that fails it draws
      // in a stand-in typeface without a word, which looks fine at a glance.
      // So: take the copy first, make sure it is a working font, and have
      // the picture drawn with that very copy. The library remembers a
      // failed fetch until the page is reloaded, hence the advice.
      const fontEmbedCSS = await getFontEmbedCSS(node);
      const file = alloFile(fontEmbedCSS);
      if (!file || !(await isWorkingFont(file))) {
        setProblem(
          "the typeface didn't load, so the banner would come out wrong. reload the page and try again."
        );
        return;
      }

      const dataUrl = await toPng(node, {
        quality: 0.95,
        pixelRatio: 2,
        fontEmbedCSS,
        // The page centres the banner with a margin. Left in, the picture
        // would carry that margin and shift the artwork to the right.
        style: { margin: "0" },
      });
      download(dataUrl, "ethanvo-banner.png");
    } catch (err) {
      console.error("Export failed", err);
      setProblem("couldn't make the picture. try again, or reload the page.");
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-bench py-16 text-on-calm">
      <div className="w-full overflow-x-auto">
        <div
          id="banner"
          style={ARTWORK}
          className="relative mx-auto shrink-0 overflow-hidden whitespace-nowrap leading-none"
        >
          <span className="absolute left-[566px] top-[96px] text-[24px] font-medium text-[#55605F]">
            i&apos;m
          </span>
          <span className="absolute left-[560px] top-[126px] text-[112px] font-semibold tracking-[-0.045em]">
            ethan vo
          </span>
          <span className="absolute left-[564px] top-[264px] text-[30px] font-medium tracking-[-0.015em]">
            fullstack &amp; mobile engineer
          </span>
          <div className="absolute left-[1116px] right-[84px] top-[132px] flex h-[132px] items-center gap-[22px] rounded-[28px] bg-[#FCFCFB] px-[30px] shadow-[0_0_0_1px_rgba(14,18,17,0.06),0_30px_50px_-30px_rgba(14,18,17,0.25)]">
            <img
              src="/logos/onda.png"
              alt="onda"
              className="h-[76px] w-[76px] rounded-[18px]"
            />
            <div>
              <p className="mb-[10px] text-[20px] font-medium text-[#55605F]">
                currently building
              </p>{" "}
              <p className="text-[36px] font-semibold tracking-[-0.02em]">
                onda
              </p>
            </div>
          </div>
        </div>
      </div>

      <button type="button" onClick={exportBanner} className="btn btn-solid">
        download as png
      </button>

      {problem && (
        <p role="alert" className="max-w-[26rem] px-5 text-center font-bold">
          {problem}
        </p>
      )}
    </div>
  );
};

export default Banner;
