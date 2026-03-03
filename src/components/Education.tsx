import React from "react";
import "./Education.css";

const Education: React.FC = () => {
  const educationData = [
    {
      degree: "Master of Computer Applications (MCA)",
      university: "Makhanlal Chaturvedi University",
      duration: "2024 - 2026",
      status: "Pursuing",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      university: "Makhanlal Chaturvedi University",
      duration: "2021 - 2024",
      status: "Completed",
    },
  ];

  return (
    <section className="education" id="education">
      <div className="container">
        <div className="education-header">
          <h2 className="section-title">Educational Background</h2>
          <p className="section-subtitle">Academic journey at Makhanlal Chaturvedi National University</p>
        </div>
        <div className="education-grid">
          {educationData.map((edu, index) => (
            <div key={index} className="education-card fade-in">
              <div className="edu-icon">🎓</div>
              <div className="edu-content">
                <span className="edu-duration">{edu.duration}</span>
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-university">{edu.university}</p>
                <span className="edu-status">{edu.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
