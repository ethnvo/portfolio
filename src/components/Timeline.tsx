import OutLink from "./OutLink";
import SectionHead from "./SectionHead";
import {
  monthLabel,
  runLength,
  span,
  timelineData,
  type timeline,
} from "./data/timelineData";

type Lane = timeline["lane"];
type Row = { lane: Lane; entry: timeline | null }; // entry null: the "now" row
type Piece = { lane: Lane; part: "up" | "down" | "full"; dashed: boolean };

// Class names written out in full, so Tailwind keeps their styles.
const LINE = { onda: "ln-onda", work: "ln-work" } as const;
const PART = { up: "ln-up", down: "ln-down", full: "ln-full" } as const;
const NODE = { onda: "nd-onda", work: "nd-work" } as const;

// Two rails, newest start first: onda's own, and one for everything else.
// A rail joins two rows on the same lane when the lower one runs straight
// into the upper one (or into "now"); it is dashed back to a row that only
// led to onda. Rows on the other lane between them let it run past.
const joins = (upper: Row, lower: Row): boolean | "dashed" => {
  if (!lower.entry) return false;
  if (lower.entry.seed) return "dashed";
  if (!upper.entry) return lower.entry.active;
  const [, end] = span(lower.entry.date);
  const [start] = span(upper.entry.date);
  return end !== null && end === start;
};

const railPieces = (rows: Row[]): Piece[][] => {
  const pieces: Piece[][] = rows.map(() => []);
  (["onda", "work"] as Lane[]).forEach((lane) => {
    const on = rows.flatMap((row, i) => (row.lane === lane ? [i] : []));
    on.slice(1).forEach((j, n) => {
      const i = on[n];
      const how = joins(rows[i], rows[j]);
      if (!how) return;
      const dashed = how === "dashed";
      pieces[i].push({ lane, part: "down", dashed });
      for (let k = i + 1; k < j; k++) pieces[k].push({ lane, part: "full", dashed });
      pieces[j].push({ lane, part: "up", dashed });
    });
  });
  return pieces;
};

const Timeline = ({ today = new Date() }: { today?: Date }) => {
  const current = timelineData.find((entry) => entry.active);
  const rows: Row[] = [
    ...(current ? [{ lane: current.lane, entry: null }] : []),
    ...timelineData.map((entry) => ({ lane: entry.lane, entry })),
  ];
  const pieces = railPieces(rows);

  return (
    <section className="sec tl">
      <SectionHead number="01" id="timeline" title="timeline" />

      <p className="meta tl-key" aria-hidden="true">
        <span className="key-onda">onda</span>
        <span className="key-work">internships</span>
      </p>

      <ol role="list" aria-labelledby="timeline">
        {rows.map(({ lane, entry }, i) => {
          const rails = (
            <span className="rails" aria-hidden="true">
              {pieces[i].map((p) => (
                <span
                  key={p.lane + p.part}
                  className={`ln ${LINE[p.lane]} ${PART[p.part]}${p.dashed ? " ln-dashed" : ""}`}
                />
              ))}
              <span
                className={`nd ${NODE[lane]}${entry ? "" : " nd-now"}${entry?.seed ? " nd-seed" : ""}`}
              />
            </span>
          );

          if (!entry)
            return (
              <li key="now" className="row tl-now">
                {rails}
                <p className="meta row-meta">
                  <span>{monthLabel(today)}</span>
                  <span className="now">now</span>
                </p>
              </li>
            );

          return (
            <li key={entry.title} className="row">
              {rails}
              <p className="meta row-meta">
                <span>{entry.date.replace(" - ", " – ")}</span>
                <span className="sep" aria-hidden="true">
                  {" · "}
                </span>
                <span>{entry.location}</span>
                {entry.extra && <span>{entry.extra}</span>}
                {entry.active && (
                  <span className="tag">{runLength(entry.date, today)}</span>
                )}
              </p>

              <div className="row-body">
                <h3 className="row-title">
                  {entry.is_exp ? (
                    <OutLink href={entry.is_exp}>{entry.title}</OutLink>
                  ) : (
                    entry.title
                  )}
                </h3>
                <img src={entry.logo} alt="" className="row-pic" />
                <p className="row-text text-pretty">{entry.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default Timeline;
