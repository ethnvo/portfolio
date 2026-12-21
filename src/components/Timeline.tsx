import OutLink from "./OutLink";
import SectionHead from "./SectionHead";
import { timelineData, whenLabel } from "./data/timelineData";

// Roles on a thin rail. The meta (when, where) sits above each role on a
// phone and in the left column on a wide screen.
const Timeline = () => (
  <section className="sec tl">
    <SectionHead number="01" id="timeline" title="timeline" />

    <ol role="list" aria-labelledby="timeline">
      {timelineData.map((entry) => (
        <li
          key={entry.title}
          className={entry.active ? "row is-now" : "row"}
        >
          <p className="meta row-meta">
            <span>{entry.date.replace(" - ", " – ")}</span>
            <span className="sep" aria-hidden="true">
              {" · "}
            </span>
            <span>{entry.location}</span>
            {entry.extra && <span>{entry.extra}</span>}
            {entry.active && <span className="now">{whenLabel(entry)}</span>}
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
      ))}
    </ol>
  </section>
);

export default Timeline;
