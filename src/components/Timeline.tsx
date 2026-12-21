import { useState, type CSSProperties } from "react";
import OutLink from "./OutLink";
import SectionHead from "./SectionHead";
import {
  LANES,
  MONTHS,
  at,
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
  const all = spans(timelineData, today);
  const now = thisMonth(today);
  const first = Math.min(...all.map((s) => at(s.year, s.from)));
  const last = Math.max(...all.map((s) => at(s.year, s.to)));
  const years = range(Math.floor(first / 12), Math.floor(last / 12));

  const pick = (id: string) => {
    const next = picked === id ? null : id;
    setPicked(next);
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
        onClick={() => pick(entry.id)}
      >
        {range(span.from, span.to).map((m) => {
          const ahead = at(span.year, m) > now;
          const isNow = entry.active && at(span.year, m) === now;
          return (
            <i key={m} className={["sq", ahead && "ahead", isNow && "sq-now"].filter(Boolean).join(" ")}>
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
            <span />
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
                  const shown = new Set<string>();
                  return (
                    <div key={lane} className="tl-r">
                      <span className="tl-rn">{lane}</span>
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
                          .map((s) => {
                            const withLogo = !shown.has(s.id);
                            shown.add(s.id);
                            return block(s, withLogo);
                          })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {last > now && <p className="meta tl-note">still to come</p>}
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
              {(entry.description || entry.hacks) && (
                <div className="row-text">
                  {entry.description && <p className="text-pretty">{entry.description}</p>}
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
