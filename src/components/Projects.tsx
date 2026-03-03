import React from "react";
import "./Projects.css";

const Projects: React.FC = () => {
  const projects = [
    {
      icon: "🏫",
      tag: "Enterprise",
      title: "Examination Board Management System",
      description:
        "A robust platform featuring a Clean Architecture backend with Minimal APIs and a modular React frontend powered by reusable UI components.",
      tech: ["C#", ".NET Core", "Minimal API", "Clean Architecture", "React"],
    },
    {
      icon: "🧩",
      tag: "Library",
      title: "Reusable UI Component Library",
      description:
        "A collection of highly configurable, battle-tested React components designed for maximum reusability across complex enterprise applications.",
      tech: ["React", "TypeScript", "Modular CSS", "Atomic Design"],
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="projects-header">
          <h2 className="section-title">Featured Work</h2>
          <p className="section-subtitle">Showcasing key projects that demonstrate technical expertise in architecture and UI</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card fade-in">
              <div className="project-image">
                <span>{project.icon}</span>
              </div>
              <div className="project-info">
                <span className="project-tag">{project.tag}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
