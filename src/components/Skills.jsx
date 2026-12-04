import React from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { skills } from "../data/portfolioData";

const Skills = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-pill">
            <Cpu size={14} /> Tech Arsenal
          </span>
          <h2 className="section-title">Technical Skills</h2>
        </div>

        <div className="skills-grid">
          {skills.map((group, index) => (
            <motion.div
              key={group.category}
              className="spotlight-card skill-card"
              onMouseMove={handleMouseMove}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
            >
              <h3>{group.category}</h3>
              <div className="skill-list">
                {group.items.map((skill) => (
                  <div key={skill.name} className="skill-chip">
                    <i className={skill.icon}></i>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;