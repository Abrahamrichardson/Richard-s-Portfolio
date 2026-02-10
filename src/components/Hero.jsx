import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/Richard.png";
import resume from "../assets/RICHARD FULL-STACK.R.pdf (3).pdf";
import "./Hero.css";

export default function Hero() {
  const roles = [
    "MERN Stack Developer",
    "Full Stack Developer",
    "React Developer",
    "Node.js Developer",
  ];

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setText(roles[index].slice(0, charIndex));
      setCharIndex(charIndex + 1);

      if (charIndex > roles[index].length) {
        setCharIndex(0);
        setIndex((index + 1) % roles.length);
      }
    }, 120);

    return () => clearTimeout(timeout);
  }, [charIndex, index]);

  return (
    <section className="hero-section" id="hero">
      <div className="container">
        <div className="hero-grid">

          {/* LEFT */}
          <div className="hero-content">
            <h1 className="hero-title">
              Hi, I’m <span>Abraham</span>
            </h1>

            <h3 className="hero-role">
              <span className="typing-text">{text}</span>
              <span className="cursor">|</span>
            </h3>

            <p className="hero-desc">
              Passionate MERN Stack Developer building modern, scalable
              web applications with clean UI and strong backend logic.
            </p>

            <div className="hero-buttons">
              <a href={resume} download className="btn-primary">
                Download Resume
              </a>

              <a href="#contact" className="btn-outline">
                Contact Me
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="hero-image-wrapper">
            <div className="image-glow">
              <img src={profile} alt="Profile" className="hero-img" />
            </div>

            {/* Socials UNDER image */}
            <div className="hero-image-socials">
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
          </div>

        </div>
      </div>
    </section>
  );
}
