type Props = { number: string; id: string; title: string };

// A quiet section header: a small number, the name, and a hairline under both.
const SectionHead = ({ number, id, title }: Props) => (
  <div className="sec-head">
    <span className="meta" aria-hidden="true">
      {number}
    </span>
    <h2 id={id} className="sec-title scroll-mt-16">
      {title}
    </h2>
  </div>
);

export default SectionHead;
