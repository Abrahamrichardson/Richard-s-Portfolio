export default function Projects() {
  return (
    <section id="projects" className="section-bg">
      <div className="container">
        <h2 className="fw-bold mb-4">Projects</h2>

        <div className="card shadow-sm">
          <div className="card-body">
            <h5 className="card-title fw-bold">
              ClinicWala – Medical Appointment Booking System
            </h5>

            <p className="card-text text-muted">
              A full-stack MERN application that allows patients to book medical
              appointments, doctors to manage schedules, and admins to oversee
              users, appointments, and revenue through role-based dashboards.
            </p>

            <p className="text-muted mb-1">
              <strong>Features:</strong> JWT Authentication, Role-based Access,
              Appointment Management, Doctor Dashboard, Admin Analytics
            </p>

            <p className="text-muted mb-3">
              <strong>Tech Stack:</strong> React.js, Node.js, Express.js,
              MongoDB, JWT, Bootstrap
            </p>

            <a
              href="https://github.com/Abrahamrichardson/ClinicWala"
              target="_blank"
              rel="noreferrer"
              className="btn btn-dark me-2"
            >
              GitHub
            </a>

            {/* Uncomment when live */}
            
            <a
              href="https://richard-frontend1.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-dark"
            >
              Live Demo
            </a>
           
          </div>
        </div>
      </div>
    </section>
  );
}
