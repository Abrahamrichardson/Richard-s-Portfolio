import emailjs from "emailjs-com";
import { useRef, useState } from "react";
import { FaUser, FaEnvelope, FaPaperPlane, FaWhatsapp } from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("idle");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        "service_8ov844a",
        "template_hhxv9xk",
        formRef.current,
        "D0pjiObWI2ZFikSJu"
      )
      .then(() => {
        setStatus("success");
        formRef.current.reset();
        setTimeout(() => setStatus("idle"), 3000);
      })
      .catch(() => setStatus("error"));
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">

        <h2 className="contact-title">
          Let’s <span>Connect</span>
        </h2>
        <p className="contact-subtitle">
          Open to internships & full-time opportunities
        </p>

        <div className="contact-grid">

          {/* LEFT – INFO */}
          <div className="contact-info">
            <h3>Let’s talk 👋</h3>
            <p>
              Feel free to reach out for opportunities, collaborations,
              or just a friendly hello.
            </p>

            <div className="contact-whatsapp">
              <a
                href="https://wa.me/919500786845"
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp /> Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* RIGHT – FORM */}
          <div className="contact-card">
            <form ref={formRef} onSubmit={sendEmail} noValidate>

              <div className="form-grid">

                {/* Name */}
                <div className="input-group">
                  <FaUser className="input-icon" />
                  <input
                    type="text"
                    name="from_name"
                    required
                    placeholder=" "
                    disabled={status === "sending"}
                  />
                  <label>Your Name</label>
                </div>

                {/* Email */}
                <div className="input-group">
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    name="from_email"
                    required
                    placeholder=" "
                    disabled={status === "sending"}
                  />
                  <label>Your Email</label>
                </div>

                {/* Message */}
                <div className="input-group textarea-group full-width">
                  <textarea
                    name="message"
                    rows="4"
                    required
                    placeholder=" "
                    disabled={status === "sending"}
                  />
                  <label>Your Message</label>
                </div>

              </div>

              {/* Status */}
              {status === "success" && (
                <p className="status success">✅ Message sent successfully!</p>
              )}

              {status === "error" && (
                <p className="status error">❌ Something went wrong.</p>
              )}

              {/* Button */}
              <button
                type="submit"
                className="send-btn"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : <>Send Message <FaPaperPlane /></>}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
