import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Projects from "./components/Projects";
import Banner from "./components/Banner";
import { useTheme, type Theme } from "./theme";

// Tiny hash router: only #banner is special (hidden tool); every other
// hash (#about, #timeline, #projects) renders the portfolio.
function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return hash;
}

type SiteProps = { theme: Theme; onToggleTheme: () => void };

// The portfolio itself.
function Site({ theme, onToggleTheme }: SiteProps) {
  // A link straight to a section (ethanvo.dev/#projects) arrives before the
  // page is drawn, so the browser finds nothing to scroll to. Finish the job
  // when the page appears. Later clicks on the nav scroll on their own.
  useEffect(() => {
    document
      .getElementById(window.location.hash.slice(1))
      ?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="page">
      <header className="wrap">
        <Navbar theme={theme} onToggleTheme={onToggleTheme} />
      </header>

      <main>
        {/* The nav sits right above this section and scrolls with the page,
            so "about" has to land at the very top to keep it in view. The
            scroll margin is far taller than the nav, which stops the scroll
            at the top of the page. */}
        <section id="about" className="wrap scroll-mt-[50vh]">
          <About />
        </section>

        {/* The sheet laid over the frame. */}
        <div className="sheet">
          <Timeline />
          <Projects />
        </div>
      </main>

      <footer className="wrap foot meta">
        <span>© 2026 ethan vo</span>
        <span>built with react &amp; tailwind</span>
      </footer>
    </div>
  );
}

function App() {
  const hash = useHash();
  const [theme, toggleTheme] = useTheme();

  if (hash === "#banner") return <Banner />;
  return <Site theme={theme} onToggleTheme={toggleTheme} />;
}

export default App;
