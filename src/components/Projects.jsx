import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Code, FolderGit2, Layers } from "lucide-react";
import { projects } from "../data/portfolioData";

const Projects = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-pill">
            <Layers size={14} /> Selected Work
          </span>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="spotlight-card project-card"
              onMouseMove={handleMouseMove}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div>
                <div className="project-top">
                  <div className="project-icon-box">
                    <FolderGit2 size={22} />
                  </div>
                  {project.featured && <span className="project-badge">Featured</span>}
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
              </div>

              <div>
                <div className="project-tech">
                  {project.tech.map((item) => (
                    <span key={item} className="tech-pill">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.liveLink ? (
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className="project-link">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  ) : (
                    <span className="project-link disabled">
                      <ExternalLink size={16} /> Live Link Soon
                    </span>
                  )}

                  {project.githubLink ? (
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="project-link">
                      <Code size={16} /> Source Code
                    </a>
                  ) : (
                    <span className="project-link disabled">
                      <Code size={16} /> Repo Soon
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;