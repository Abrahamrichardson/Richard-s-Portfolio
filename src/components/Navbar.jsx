export default function Navbar({ toggleDark }) {
  return (
    <nav className="navbar navbar-expand-lg fixed-top bg-white shadow">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          R Abraham Richardson
        </a>

        <div>
          <a className="nav-link d-inline mx-2" href="#about">About</a>
          <a className="nav-link d-inline mx-2" href="#skills">Skills</a>
          <a className="nav-link d-inline mx-2" href="#projects">Projects</a>
          <a className="nav-link d-inline mx-2" href="#contact">Contact</a>

          <button
            onClick={toggleDark}
            className="btn btn-outline-dark ms-3"
          >
            🌙
          </button>
        </div>
      </div>
    </nav>
  );
}
