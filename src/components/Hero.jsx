import { useEffect, useState } from "react";
import profile from "../assets/Richard.png";
import resume from "../assets/RICHARD FULL-STACK.R.pdf (3).pdf";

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
    <section className="hero">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT */}
          <div className="col-md-6 hero-text">
            <h1 className="display-4 fw-bold mb-3">
              Hii I'm Abraham
            </h1>

            <h4 className="text-secondary mb-4">
              <span className="typing">{text}</span>
            </h4>

         <a
  href={resume}
  download
  className="btn btn-dark btn-lg me-3"
>
  Download Resume
</a>


            <a href="#contact" className="btn btn-outline-dark btn-lg">
              Contact Me
            </a>
          </div>

          {/* RIGHT */}
          <div className="col-md-6 text-center hero-image">
            <div className="image-glow">
              <img src={profile} alt="Profile" className="hero-img" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
