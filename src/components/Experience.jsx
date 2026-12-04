import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, ExternalLink, Sparkles } from "lucide-react";
import { experience, education, certifications } from "../data/portfolioData";

const Experience = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-pill">
            <Sparkles size={14} /> Journey & Credentials
          </span>
          <h2 className="section-title">Experience, Education & Certifications</h2>
        </div>

        {/* Top Row: Experience (Left) & Education (Right) */}
        <div className="exp-edu-grid">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="column-heading">
              <Briefcase size={22} color="#38bdf8" /> Work Experience
            </h3>
            {experience.map((exp) => (
              <div
                key={exp.id}
                className="spotlight-card timeline-card"
                onMouseMove={handleMouseMove}
              >
                <h4>{exp.role}</h4>
                <span className="timeline-meta">
                  {exp.company} • {exp.location} ({exp.duration})
                </span>
                <ul>
                  {exp.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="column-heading">
              <GraduationCap size={22} color="#a855f7" /> Education
            </h3>
            {education.map((edu) => (
              <div
                key={edu.id}
                className="spotlight-card timeline-card"
                style={{ borderLeftColor: "#a855f7" }}
                onMouseMove={handleMouseMove}
              >
                <h4>{edu.degree}</h4>
                <span className="timeline-meta" style={{ color: "#c084fc" }}>
                  {edu.institution} • {edu.year}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Row: Full-Width Left-to-Right Certifications Grid */}
        <motion.div
          className="certs-full-section"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="column-heading">
            <Award size={22} color="#c084fc" /> Certifications & Achievements
          </h3>

          <div className="certs-grid">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="spotlight-card cert-card"
                onMouseMove={handleMouseMove}
              >
                <div>
                  <div className="cert-header">
                    <div className="cert-badge-icon">
                      <Award size={22} />
                    </div>
                  </div>
                  <h4>{cert.title}</h4>
                  <span className="timeline-meta" style={{ color: "#c084fc" }}>
                    {cert.issuer}
                  </span>
                </div>

                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                    style={{ marginTop: "1rem" }}
                  >
                    <ExternalLink size={15} /> View Certificate
                  </a>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;