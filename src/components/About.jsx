import React from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";

const About = () => {
  const stats = [
    { number: "1+", label: "Year Full-Stack Experience" },
    { number: "6+", label: "Full-Stack & Web Projects" },
    { number: "BCA", label: "MDSU Ajmer (2026)" },
    { number: "100%", label: "Responsive & Clean Code" },
  ];

  return (
    <section id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Introduction</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p>{personalInfo.about}</p>
            <p>
              Whether designing intuitive React frontends or architecting RESTful APIs with FastAPI and Flask, I enjoy turning real-world requirements into clean, reliable web software.
            </p>
          </motion.div>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-card">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;