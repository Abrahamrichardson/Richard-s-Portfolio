import "./About.css";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">

        {/* Heading */}
        <h2 className="about-title">
          About <span>Me</span>
        </h2>

        <div className="about-card">

          {/* Left content */}
          <div className="about-text">
            <p>
              I am a <span>MERN Stack Developer</span> with hands-on experience
              in building full-stack web applications using
              <span> React.js</span>, <span> Node.js</span>,
              <span> Express.js</span>, and <span> MongoDB</span>.
              I focus on creating <span>secure</span>, <span>scalable</span>,
              and <span>user-friendly</span> applications.
            </p>

            <p>
              I have worked with <span>REST APIs</span>, <span>JWT authentication</span>,
              <span> role-based access control</span>, and modern UI systems.
              I enjoy solving real-world problems through clean and
              efficient code and continuously improving my skills.
            </p>
          </div>

          {/* Right stats */}
          <div className="about-stats">
            <div className="stat-card">
              <h3>10+</h3>
              <p>Projects</p>
            </div>

            <div className="stat-card">
              <h3>MERN</h3>
              <p>Stack</p>
            </div>

            <div className="stat-card">
              <h3>REST</h3>
              <p>APIs</p>
            </div>

            <div className="stat-card">
              <h3>JWT</h3>
              <p>Auth</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
