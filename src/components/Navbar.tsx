import ThemeToggle from "./ThemeToggle";
import type { Theme } from "../theme";

const links = [
  { href: "#about", label: "about" },
  { href: "#timeline", label: "timeline" },
  { href: "#projects", label: "projects" },
];

type Props = { theme: Theme; onToggleTheme: () => void };

// One plain row at the top of the frame. It scrolls away with the page.
const Navbar = ({ theme, onToggleTheme }: Props) => (
  <nav aria-label="sections" className="nav">
    <a href="#about" className="brand">
      ethanvo.dev
    </a>

    <div className="nav-links">
      {links.map(({ href, label }) => (
        <a key={href} href={href}>
          {label}
        </a>
      ))}
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </div>
  </nav>
);

export default Navbar;
