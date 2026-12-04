import React, { useState } from "react";
import { Mail, MapPin, Code, ExternalLink, Send } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">Contact Me</h2>
        </div>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Let's Build Something Together</h3>
            <p>
              Looking for a Python Full Stack Developer for your team or freelance project? Feel free to reach out via email or connect on GitHub and LinkedIn.
            </p>

            <a href={`mailto:${personalInfo.email}`} className="contact-item">
              <Mail size={20} color="#38bdf8" /> {personalInfo.email}
            </a>

            <div className="contact-item">
              <MapPin size={20} color="#38bdf8" /> {personalInfo.location}
            </div>

            {personalInfo.github && (
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="contact-item">
                <Code size={20} color="#38bdf8" /> GitHub Profile
              </a>
            )}

            {personalInfo.linkedin && (
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="contact-item">
                <ExternalLink size={20} color="#38bdf8" /> LinkedIn Profile
              </a>
            )}
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <textarea
              rows="5"
              placeholder="Your Message..."
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            ></textarea>

            <button type="submit" className="btn btn-primary" style={{ justifyContent: "center" }}>
              <Send size={18} /> Send Message
            </button>

            {submitted && (
              <p style={{ color: "#38bdf8", fontSize: "0.9rem", marginTop: "0.5rem" }}>
                Opening your email client to send the message!
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;