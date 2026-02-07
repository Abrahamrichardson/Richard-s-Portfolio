import emailjs from "emailjs-com";
import { useRef } from "react";

export default function Contact() {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_8ov844a",      // ✅ Service ID
        "template_hhxv9xk",     // ✅ Template ID
        formRef.current,
        "D0pjiObWI2ZFikSJu"     // ✅ Public Key
      )
      .then(() => {
        alert("✅ Message sent successfully");
        formRef.current.reset();
      })
      .catch((error) => {
        console.error(error);
        alert("❌ Message failed");
      });
  };

  return (
    <section id="contact" className="section-bg">
      <div className="container">

        {/* 🔹 Heading */}
        <h2 className="fw-bold text-center mb-2">
          Get In Touch
        </h2>

        {/* 🔹 Subtitle */}
        <p className="text-center text-muted mb-4">
          Open to internships & full-time opportunities
        </p>

        {/* 🔹 Contact Form */}
        <form
          ref={formRef}
          onSubmit={sendEmail}
          className="row g-3 justify-content-center"
        >
          <div className="col-md-5">
            <input
              type="text"
              name="from_name"
              className="form-control"
              placeholder="Your Name"
              required
            />
          </div>

          <div className="col-md-5">
            <input
              type="email"
              name="from_email"
              className="form-control"
              placeholder="Your Email"
              required
            />
          </div>

          <div className="col-md-10">
            <textarea
              name="message"
              className="form-control"
              rows="4"
              placeholder="Your Message"
              required
            ></textarea>
          </div>

          <div className="col-12 text-center">
            <button className="btn btn-success px-5">
              Send Message
            </button>
          </div>
        </form>

        {/* 🔹 WhatsApp Button */}
        <div className="text-center mt-4">
          <a
            href="https://wa.me/919500786845"   // 👈 replace with your number
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-success"
          >
            📱 Chat on WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}
