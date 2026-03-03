import React from "react";
import "./Skills.css";

const Skills: React.FC = () => {
  const categories = [
    {
      icon: "💻",
      name: "Frontend Development",
      skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vite", "jQuery", "Bootstrap"],
    },
    {
      icon: "⚙️",
      name: "Backend Development",
      skills: ["C#", ".NET", "Minimal API", "RESTful API", "Clean Architecture", "MVC Pattern"],
    },
    {
      icon: "🛠️",
      name: "Tools & Databases",
      skills: ["SQL Server", "Git", "Visual Studio", "Visual Studio Code", "Scalar", "Swagger", "SSMS"],
    },
  ];

  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="skills-header">
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">Core technical stack used in professional software development</p>
        </div>
        <div className="skills-grid">
          {categories.map((cat, index) => (
            <div key={index} className="skill-category fade-in">
              <div className="skill-icon">{cat.icon}</div>
              <h3>{cat.name}</h3>
              <div className="skill-tags">
                {cat.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
