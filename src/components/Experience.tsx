import React from "react";
import "./Experience.css";

const Experience: React.FC = () => {
  const experiences = [
    {
      role: "Full Stack Developer",
      company: "",
      location: "Bhopal, MP",
      duration: "3 Months",
      description: [
        "Developing enterprise-scale management systems.",
        "Working with C# and .NET for scalable backend solutions.",
        "Implementing Clean Architecture and Minimal APIs.",
        "Building modular and reusable UI components with React and TypeScript.",
      ],
      tags: ["C#", ".NET", "Clean Architecture", "React", "Minimal API"],
    },
  ];

  return (
    <section className="experience" id="experience">
      <div className="container">
        <div className="experience-header">
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">Real-world development experience</p>
        </div>

        <div className="experience-tabs">
          <button className="tab-btn active">💼 Work Experience</button>
        </div>

        <div className="experience-content active">
          <div className="timeline">
            {experiences.map((exp, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h3 className="timeline-title">{exp.role}</h3>
                  <p className="timeline-company">{exp.location}</p>
                  <p className="timeline-duration">{exp.duration}</p>
                  <div className="timeline-description">
                    <ul>
                      {exp.description.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="exp-tags">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
