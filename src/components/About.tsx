const newTab = { target: "_blank", rel: "noopener noreferrer" };

// The opening, on the frame: name and photo side by side, then who I am and
// how to reach me.
const About = () => (
  <div className="hero">
    <h1 className="hero-name">
      <span className="hero-im">i&apos;m</span> ethan
    </h1>

    <img src="/headshot.png" alt="Ethan Vo" className="me" />

    <div className="intro">
      <p className="role">fullstack &amp; mobile engineer</p>

      <div className="bio text-pretty">
        <p>
          Hi! I&apos;m Ethan Vo, a fourth-year Software Engineering major at UC
          Irvine.
        </p>
        <p>
          I thrive under pressure, whether I&apos;m leading teams, competing in
          hackathons, or building startups. Always trying to reach the next
          level as an engineer, a leader, and a founder who turns ideas into
          impact.
        </p>
      </div>

      <div className="actions">
        <a href="/Ethan Vo Resume F.pdf" className="btn btn-solid" {...newTab}>
          explore my cv
        </a>
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=ekvo@uci.edu"
          className="btn btn-line"
          {...newTab}
        >
          contact me
        </a>
        <div className="links">
          <a href="https://github.com/ethnvo/" className="link" {...newTab}>
            github
          </a>
          <a
            href="https://www.linkedin.com/in/ethnvo/"
            className="link"
            {...newTab}
          >
            linkedin
          </a>
        </div>
      </div>
    </div>
  </div>
);

export default About;
