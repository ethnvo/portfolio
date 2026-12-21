import OutLink from "./OutLink";
import SectionHead from "./SectionHead";
import { projects } from "./data/projectData";

// Projects as ruled rows with a small square picture. A project with a
// write-up links to it from its name.
const Projects = () => (
  <section className="sec work">
    <SectionHead number="02" id="projects" title="projects" />

    <ul role="list" aria-labelledby="projects">
      {projects.map((project) => (
        <li key={project.title} className="row">
          <p className="meta row-meta">
            {project.event && <span>{project.event}</span>}
            {project.award && <span className="award">{project.award}</span>}
          </p>

          <div className="row-body">
            <h3 className="row-title">
              {project.link ? (
                <OutLink href={project.link}>{project.title}</OutLink>
              ) : (
                project.title
              )}
            </h3>
            <img src={project.logo} alt="" className="row-pic" />
            <div className="row-text">
              <p className="text-pretty">{project.description}</p>
              <p className="meta">{project.technologies.join(", ")}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default Projects;
