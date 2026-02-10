import "./Projects.css";

export default function Projects() {
  const projects = [
    {
      title: "ClinicWala – Medical Appointment System",
      description:
        "A full-stack MERN application that allows patients to book appointments, doctors to manage schedules, and admins to monitor users, appointments, and revenue through role-based dashboards.",
      features: [
        "JWT Authentication",
        "Role-based Access",
        "Doctor Dashboard",
        "Admin Analytics",
        "Appointment Management",
      ],
      tech: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "JWT",
        "Bootstrap",
      ],
      github: "https://github.com/Abrahamrichardson/ClinicWala",
      live: "https://richard-frontend1.vercel.app/",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">

        {/* Heading */}
        <h2 className="projects-title">
          My <span>Projects</span>
        </h2>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              {/* Content */}
              <h3>{project.title}</h3>

              <p className="project-desc">
                {project.description}
              </p>

              {/* Features */}
              <div className="project-features">
                {project.features.map((f, i) => (
                  <span key={i}>{f}</span>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>

              {/* Buttons */}
              <div className="project-buttons">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  Live Demo
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
