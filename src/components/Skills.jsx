import "./Skills.css";

export default function Skills() {
  const skillGroups = [
    {
      title: "Frontend",
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript (ES6+)",
        "React.js",
        "React Hooks",
        "React Router",
        "Bootstrap",
        "Tailwind CSS",
      ],
    },
    {
      title: "Backend",
      skills: [
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "Authentication & Authorization",
      ],
    },
    {
      title: "Database",
      skills: [
        "MongoDB",
        "Mongoose",
        "CRUD Operations",
      ],
    },
    {
      title: "Security",
      skills: [
        "JWT Authentication",
        "bcrypt Password Hashing",
      ],
    },
    {
      title: "Tools & Deployment",
      skills: [
        "Git",
        "GitHub",
        "Postman",
        "VS Code",
        "MongoDB Atlas",
        "Netlify",
        "Render",
      ],
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">

        {/* Heading */}
        <h2 className="skills-title">
          My <span>Skills</span>
        </h2>

        {/* Skill Cards */}
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <div className="skill-card" key={index}>
              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill, i) => (
                  <span key={i}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
