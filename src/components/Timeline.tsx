import { useState, type CSSProperties } from "react";
import OutLink from "./OutLink";
import SectionHead from "./SectionHead";
import {
  LANES,
  MONTHS,
  at,
  quarterOf,
  spans,
  thisMonth,
  timelineData,
  type Span,
} from "./data/timelineData";

const byId = new Map(timelineData.map((entry) => [entry.id, entry]));
const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

// A month grid of what was going on, then every entry written out. Tapping
// a block picks its entry in the list below and scrolls to it.
const Timeline = ({ today = new Date() }: { today?: Date }) => {
  const [picked, setPicked] = useState<string | null>(null);
  // The school quarter a tapped square belongs to, to list its classes.
  const [quarter, setQuarter] = useState<string | null>(null);
  const all = spans(timelineData, today);
  const now = thisMonth(today);
  const first = Math.min(...all.map((s) => at(s.year, s.from)));
  const last = Math.max(...all.map((s) => at(s.year, s.to)));
  const years = range(Math.floor(first / 12), Math.floor(last / 12));
  // Each entry's logo once, on its first square; its colour carries it after.
  const opening = new Set(timelineData.map((e) => all.find((s) => s.id === e.id)));

  const pick = (id: string, q: string | null) => {
    const next = picked === id && quarter === q ? null : id;
    setPicked(next);
    setQuarter(next ? q : null);
    if (!next) return;
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById(`tl-${id}`)
      ?.scrollIntoView?.({ behavior: still ? "auto" : "smooth", block: "center" });
  };

  const block = (span: Span, withLogo: boolean) => {
    const entry = byId.get(span.id)!;
    const hk = !entry.logo;
    return (
      <button
        key={`${span.id}-${span.from}`}
        type="button"
        className={`run${hk ? " run-hk" : ""}${picked === entry.id ? " is-on" : ""}`}
        style={{ gridColumn: `${span.from + 1} / ${span.to + 2}`, "--tint": entry.tint } as CSSProperties}
        aria-label={`${entry.title}, ${entry.date.replace(" - ", " to ")}`}
        aria-controls={`tl-${entry.id}`}
        aria-pressed={picked === entry.id}
        onClick={(e) => {
          const q = (e.target as HTMLElement).closest<HTMLElement>("[data-q]")?.dataset.q ?? null;
          pick(entry.id, q);
        }}
      >
        {range(span.from, span.to).map((m) => {
          const ahead = at(span.year, m) > now;
          const isNow = entry.active && at(span.year, m) === now;
          const q = quarterOf(span.year, m);
          const classes = q ? entry.courses?.[q] : undefined;
          return (
            <i
              key={m}
              className={["sq", ahead && "ahead", isNow && "sq-now"].filter(Boolean).join(" ")}
              data-q={classes ? q! : undefined}
            >
              {classes && (
                // On hover (a pointer that can hover): that quarter's classes.
                <span className={m >= 6 ? "tip tip-r" : "tip"} aria-hidden="true">
                  <span className="tip-q">
                    {q}
                    {ahead && " · planned"}
                  </span>
                  {classes.map((c) => (
                    <span key={c.code} className="tip-c">
                      <b>{c.code}</b> {c.name}
                    </span>
                  ))}
                </span>
              )}
              {hk && (
                <>
                  <b />
                  <b />
                </>
              )}
              {!hk && withLogo && m === span.from && <img src={entry.logo!} alt="" />}
            </i>
          );
        })}
      </button>
    );
  };

  return (
    <section className="sec tl">
      <SectionHead number="01" id="timeline" title="timeline" />

      <div className={picked ? "tl-grid picking" : "tl-grid"} role="group" aria-label="timeline by month">
        <div className="tl-yr tl-head" aria-hidden="true">
          <span />
          <div className="tl-r">
            <div className="tl-cells tl-mon">
              {MONTHS.map((m, i) => (
                <span key={i}>{m[0]}</span>
              ))}
            </div>
          </div>
        </div>

        {years.map((year) => {
          const lanes = LANES.filter((lane) => all.some((s) => s.year === year && s.lane === lane));
          return (
            <div key={year} className="tl-yr">
              <span className="tl-yr-n">{year}</span>
              <div className="tl-rows">
                {lanes.map((lane) => {
                  return (
                    <div key={lane} className="tl-r">
                      <div className="tl-cells">
                        {range(0, 11)
                          .filter((m) => at(year, m) >= first && at(year, m) <= last)
                          .map((m) => (
                            <i
                              key={m}
                              aria-hidden="true"
                              className={at(year, m) > now ? "sq-e ahead" : "sq-e"}
                              style={{ gridColumn: m + 1 }}
                            />
                          ))}
                        {all
                          .filter((s) => s.year === year && s.lane === lane)
                          .map((s) => block(s, opening.has(s)))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <ol role="list" aria-labelledby="timeline" className="tl-list">
        {timelineData.map((entry) => (
          <li key={entry.id} id={`tl-${entry.id}`} className={picked === entry.id ? "row is-on" : "row"}>
            <p className="meta row-meta">
              <span>{entry.date.replace(" - ", " – ")}</span>
              {entry.location && (
                <>
                  <span className="sep" aria-hidden="true">
                    {" · "}
                  </span>
                  <span>{entry.location}</span>
                </>
              )}
              {entry.active && <span className="now">now</span>}
            </p>

            <div className="row-body">
              <h3 className="row-title">
                {entry.is_exp ? <OutLink href={entry.is_exp}>{entry.title}</OutLink> : entry.title}
              </h3>
              {entry.logo ? (
                <img src={entry.logo} alt="" className="row-pic" />
              ) : (
                <span className="row-pic hk-pic" aria-hidden="true">
                  <b />
                  <b />
                  <b />
                </span>
              )}
              {(entry.description || entry.hacks || (picked === entry.id && quarter)) && (
                <div className="row-text">
                  {entry.description && <p className="text-pretty">{entry.description}</p>}
                  {picked === entry.id && quarter && entry.courses?.[quarter] && (
                    <div className="term">
                      <p className="meta">{quarter}</p>
                      <ul role="list">
                        {entry.courses[quarter].map((c) => (
                          <li key={c.code}>
                            <span className="meta">{c.code}</span> {c.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {entry.hacks && (
                    <ul role="list" className="hacks">
                      {entry.hacks.map((h) => (
                        <li key={h.name}>
                          {h.link ? (
                            <a href={h.link} target="_blank" rel="noopener noreferrer">
                              {h.name}
                            </a>
                          ) : (
                            <span>{h.name}</span>
                          )}
                          <span className="meta">
                            {h.event}
                            {h.note && ` · ${h.note}`}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Timeline;
