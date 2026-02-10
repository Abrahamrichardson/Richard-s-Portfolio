import emailjs from "emailjs-com";
import { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPaperPlane,
  FaWhatsapp,
} from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [status, setStatus] = useState("idle");

  /* ===============================
     VALIDATION RULES
  =============================== */
  const validate = (data) => {
    const errors = {};

    // Name validation
    if (!data.name.trim()) {
      errors.name = "Name is required";
    } else if (data.name.length < 3) {
      errors.name = "Minimum 3 characters required";
    }

    // Email validation
    if (!data.email.trim()) {
      errors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
    ) {
      errors.email = "Enter a valid email address";
    }

    // Message validation
    if (!data.message.trim()) {
      errors.message = "Message is required";
    } else if (data.message.length < 10) {
      errors.message = "Minimum 10 characters required";
    }

    return errors;
  };

  /* ===============================
     HANDLE INPUT CHANGE (REAL TIME)
  =============================== */
  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedData = { ...formData, [name]: value };
    setFormData(updatedData);

    const validationErrors = validate(updatedData);
    setErrors(validationErrors);
    setIsValid(Object.keys(validationErrors).length === 0);
  };

  /* ===============================
     SEND EMAIL
  =============================== */
  const sendEmail = (e) => {
    e.preventDefault();

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length !== 0) {
      setErrors(validationErrors);
      setIsValid(false);
      return;
    }

    setStatus("sending");

    emailjs
      .send(
        "service_8ov844a",
        "template_hhxv9xk",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "D0pjiObWI2ZFikSJu"
      )
      .then(() => {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setErrors({});
        setIsValid(false);

        setTimeout(() => setStatus("idle"), 3000);
      })
      .catch(() => {
        setStatus("error");
      });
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
          {/* LEFT */}
          <div className="contact-info">
            <h3>Let’s talk 👋</h3>
            <p>
              Feel free to reach out for opportunities, collaborations,
              or just a friendly hello.
            </p>

            <a
              href="https://wa.me/919500786845"
              target="_blank"
              rel="noreferrer"
              className="whatsapp-btn"
            >
              <FaWhatsapp /> Chat on WhatsApp
            </a>
          </div>

          {/* RIGHT */}
          <div className="contact-card">
            <form onSubmit={sendEmail} noValidate>
              {/* NAME */}
              <div
                className={`input-group ${
                  errors.name
                    ? "error"
                    : formData.name
                    ? "success"
                    : ""
                }`}
              >
                <FaUser className="input-icon" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder=" "
                />
                <label>Your Name</label>
                {errors.name && <small>{errors.name}</small>}
              </div>

              {/* EMAIL */}
              <div
                className={`input-group ${
                  errors.email
                    ? "error"
                    : formData.email
                    ? "success"
                    : ""
                }`}
              >
                <FaEnvelope className="input-icon" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder=" "
                />
                <label>Your Email</label>
                {errors.email && <small>{errors.email}</small>}
              </div>

              {/* MESSAGE */}
              <div
                className={`input-group textarea-group ${
                  errors.message
                    ? "error"
                    : formData.message
                    ? "success"
                    : ""
                }`}
              >
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder=" "
                />
                <label>Your Message</label>
                {errors.message && <small>{errors.message}</small>}
              </div>

              {/* STATUS */}
              {status === "success" && (
                <p className="status success">
                  ✅ Message sent successfully!
                </p>
              )}

              {status === "error" && (
                <p className="status error">
                  ❌ Something went wrong. Try again.
                </p>
              )}

              {/* BUTTON */}
              <button
                type="submit"
                className="send-btn"
                disabled={!isValid || status === "sending"}
              >
                {status === "sending" ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message <FaPaperPlane />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
