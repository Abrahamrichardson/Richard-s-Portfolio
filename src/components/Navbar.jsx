import { useEffect, useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={`navbar-custom ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">

        {/* Logo */}
        <div
          className="nav-logo"
          onClick={() => scrollToSection("hero")}
        >
          Abraham Richardson <span>.</span> R
        </div>

        {/* Links */}
        <div className="nav-links">
          <span onClick={() => scrollToSection("about")}>About</span>
          <span onClick={() => scrollToSection("skills")}>Skills</span>
          <span onClick={() => scrollToSection("projects")}>Projects</span>
          <span onClick={() => scrollToSection("contact")}>Contact</span>
        </div>

      </div>
    </nav>
  );
}
