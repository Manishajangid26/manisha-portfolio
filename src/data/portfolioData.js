export const personalInfo = {
  name: "Manisha Jangir",
  role: "Python Full Stack Developer",
  rolesList: [
    "Python Full Stack Developer",
    "FastAPI & Flask Backend Engineer",
    "React.js Frontend Architect",
    "REST API & Database Specialist",
  ],
  location: "Didwana, Rajasthan",
  email: "manishajangid12665@gmail.com",
  tagline:
    "Engineering high-performance full-stack web applications, scalable Python backends, and interactive React interfaces.",
  about:
    "I am a Python Full Stack Developer from Didwana, Rajasthan, with 1 year of production experience building full-stack web applications, resolving complex bugs, and managing digital platforms. Having completed my BCA from MDSU Ajmer in October 2026, I craft sleek, responsive user experiences backed by fast, reliable Python & SQL architectures.",
  github: "https://github.com/Manishajangid26",
  linkedin: "", // Apna LinkedIn link yahan paste karein
  resumeUrl: "/resume.pdf",
};

export const skills = [
  {
    category: "Frontend Engineering",
    items: [
      { name: "React.js", icon: "devicon-react-original colored" },
      { name: "JavaScript (ES6+)", icon: "devicon-javascript-plain colored" },
      { name: "HTML5", icon: "devicon-html5-plain colored" },
      { name: "CSS3", icon: "devicon-css3-plain colored" },
      { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" },
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "FastAPI", icon: "devicon-fastapi-plain colored" },
      { name: "Flask", icon: "devicon-flask-original" },
      { name: "RESTful APIs", icon: "devicon-swagger-plain colored" },
    ],
  },
  {
    category: "Database & ORM",
    items: [
      { name: "SQL", icon: "devicon-azuresqldatabase-plain colored" },
      { name: "SQLite", icon: "devicon-sqlite-plain colored" },
      { name: "SQLAlchemy", icon: "devicon-sqlalchemy-plain" },
      { name: "PostgreSQL / MySQL", icon: "devicon-mysql-plain colored" },
    ],
  },
  {
    category: "DevOps, Tools & Cloud",
    items: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original" },
      { name: "Linux / VPS", icon: "devicon-linux-plain" },
      { name: "Nginx", icon: "devicon-nginx-original colored" },
      { name: "Vercel", icon: "devicon-vercel-original" },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Aurelia Stays — Luxury Boutique Hotel Platform",
    description:
      "Full-stack heritage resort & boutique hotel booking system featuring room discovery, real-time reservation workflows, and an administrative management dashboard.",
    tech: ["React", "FastAPI", "SQLite", "SQLAlchemy"],
    liveLink: "https://aurelia-stays-fullstack-2.onrender.com",
    githubLink: "https://github.com/Manishajangid26/aurelia-stays-fullstack",
    featured: true,
  },
  {
    id: 2,
    title: "Cake Factory Kota — Bakery E-Commerce",
    description:
      "Production bakery e-commerce platform with dynamic product catalog, custom cake ordering flow, and a secure admin portal for order and inventory tracking.",
    tech: ["Python", "Flask", "SQLite", "JavaScript"],
    liveLink: "",
    githubLink: "https://github.com/Manishajangid26/flasktask",
    featured: true,
  },
  {
    id: 3,
    title: "TaskFlow — Productivity & Workflow Manager",
    description:
      "Streamlined task management platform enabling users to organize projects, set deadlines, and track real-time completion metrics cleanly.",
    tech: ["React", "Python", "REST API", "CSS3"],
    liveLink: "https://manishajangid26.github.io/taskflow",
    githubLink: "https://github.com/Manishajangid26/taskflow",
    featured: true,
  },
  {
    id: 4,
    title: "JobValue — Career & Hiring Analytics Dashboard",
    description:
      "Interactive career intelligence dashboard designed to visualize job market metrics, filter roles, and manage application pipelines.",
    tech: ["React", "JavaScript", "Bootstrap", "CSS3"],
    liveLink: "https://jobvault-fastapi-1.onrender.com",
    githubLink: "https://github.com/Manishajangid26/jobvault-fastapi",
    featured: false,
  },
  {
    id: 5,
    title: "CineScope — Movie Discovery Engine",
    description:
      "Dynamic movie exploration web app with instant search, genre filtering, ratings breakdown, and responsive detail views.",
    tech: ["React", "JavaScript", "REST API", "CSS3"],
    liveLink: "https://cineverse-flask-movieapp-1.onrender.com",
    githubLink: "https://github.com/Manishajangid26/cineverse-flask-movieapp",
    featured: false,
  },
  {
    id: 6,
    title: "Smart To-Do — Instant Task Tracker",
    description:
      "High-speed daily planner with instant state toggles, priority filters, and persistent browser storage.",
    tech: ["JavaScript", "HTML5", "CSS3"],
    liveLink: "",
    githubLink: "",
    featured: false,
  },
];

export const experience = [
  {
    id: 1,
    role: "Web Developer (Python Full Stack)",
    company: "Code Webzz",
    location: "Jaipur, Rajasthan",
    duration: "1 Year Experience",
    points: [
      "Architected, customized, and deployed responsive client websites and interactive web templates.",
      "Diagnosed and resolved critical frontend & backend bugs, improving site reliability and load speed.",
      "Managed social media channels and digital campaigns to strengthen client online presence.",
    ],
  },
];

export const education = [
  {
    id: 1,
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Maharshi Dayanand Saraswati University (MDSU), Ajmer",
    year: "Completed Oct 2026",
  },
  {
    id: 2,
    degree: "Senior Secondary (12th)",
    institution: "Rajasthan Board",
    year: "2023",
  },
];

export const certifications = [
  {
    id: 1,
    title: "Python Full Stack Web Development",
    issuer: "Catalystprogrammers",
    link: "/cirtificate.pdf", 
  },
  {
    id: 2,
    title: "Generative AI Studio Certificate",
    issuer: "Google Cloud",
    link: "/certification.pdf", 
  },
  {
    id: 3,
    title: "Python Full Stack Developer Internship",
    issuer: "Catalyst Programmers",
    link: "/Intership.pdf", 
  },
];