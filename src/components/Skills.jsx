export default function Skills() {
 const skills = [
  // Frontend
  "HTML5",
  "CSS3",
  "JavaScript (ES6+)",
  "React.js",
  "React Hooks",
  "React Router",
  "Bootstrap",
  "Tailwind CSS",

  // Backend
  "Node.js",
  "Express.js",
  "RESTful APIs",
  "Authentication & Authorization",

  // Database
  "MongoDB",
  "Mongoose",
  "CRUD Operations",

  // Security
  "JWT Authentication",
  "bcrypt Password Hashing",

  // Tools
  "Git",
  "GitHub",
  "Postman",
  "VS Code",

  // Deployment
  "MongoDB Atlas",
  "Netlify",
  "Render"
];


  return (
    <section id="skills" className="section-bg">
      <div className="container">
        <h2 className="fw-bold mb-4">Skills</h2>

        {skills.map((skill, index) => (
          <span
            key={index}
            className="badge bg-secondary m-2 p-2 fs-6"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
