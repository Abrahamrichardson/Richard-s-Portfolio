import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* Name & Role */}
        <h3 className="footer-name">
          Abraham <span>Raja</span>
        </h3>
        <p className="footer-role">MERN Stack Developer</p>

        {/* Social Icons */}
        <div className="footer-socials">
          <a
            href="https://github.com/Abrahamrichardson"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/r-abraham-richardson-15697b338/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
        </div>

        {/* Copyright */}
        <p className="footer-copy">
          © {year} Abraham Raja. All rights reserved.
        </p>

        {/* Back to top */}
        <button className="back-to-top" onClick={scrollTop}>
          <FaArrowUp />
        </button>

      </div>
    </footer>
  );
}
