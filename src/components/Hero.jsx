import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Terminal } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = personalInfo.rolesList[roleIndex];
    const speed = isDeleting ? 40 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentRole.length) {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      } else if (!isDeleting && displayedText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % personalInfo.rolesList.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="status-badge">
            <span className="pulse-dot"></span>
            {personalInfo.location} • Open to Work
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <div className="hero-role">
            &gt; {displayedText}
            <span className="cursor-blink">|</span>
          </div>

          <p className="hero-tagline">{personalInfo.tagline}</p>

          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              Hire Me <ArrowRight size={18} />
            </a>
            <a
              href={personalInfo.resumeUrl}
              download="Manisha_Jangir_Resume.pdf"
              className="btn btn-outline"
            >
              <Download size={18} /> Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          className="code-window"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="code-header">
            <div className="window-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="code-filename" style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <Terminal size={14} color="#38bdf8" /> developer_profile.py
            </span>
          </div>
          <pre className="code-body">
            <code>
              <span className="kw">class</span> <span className="fn">FullStackDeveloper</span>:{"\n"}
              {"  "}<span className="kw">def</span> <span className="fn">__init__</span>(self):{"\n"}
              {"    "}self.<span className="prop">name</span> = <span className="str">"Manisha Jangir"</span>{"\n"}
              {"    "}self.<span className="prop">experience</span> = <span className="str">"1 Year (Code Webzz)"</span>{"\n"}
              {"    "}self.<span className="prop">stack</span> = [{"\n"}
              {"      "}<span className="str">"Python"</span>, <span className="str">"FastAPI"</span>, <span className="str">"Flask"</span>,{"\n"}
              {"      "}<span className="str">"React.js"</span>, <span className="str">"SQLAlchemy"</span>{"\n"}
              {"    "}]{"\n\n"}
              {"  "}<span className="kw">def</span> <span className="fn">build_solution</span>(self, idea):{"\n"}
              {"    "}<span className="kw">return</span> <span className="str">f"Scalable Web App for &#123;idea&#125;"</span>
            </code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;