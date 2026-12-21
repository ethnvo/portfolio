type Props = { href: string; children: string };

// A title that opens a page elsewhere, with a small ↗ after it. The arrow is
// drawn on the title's last word, which never breaks from it, so it can't
// end up alone on a line.
const OutLink = ({ href, children }: Props) => {
  const cut = children.lastIndexOf(" ") + 1;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children.slice(0, cut)}
      <span className="out">{children.slice(cut)}</span>
    </a>
  );
};

export default OutLink;
