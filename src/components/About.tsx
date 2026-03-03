import React from "react";
import "./About.css";

const About: React.FC = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-image">
            <div className="about-image-main">
              <div className="about-placeholder-icon">👨‍💻</div>
            </div>
          </div>
          <div className="about-text">
            <h2 className="section-title">About Me</h2>
            <p>
              I am a <strong>Junior Software Developer</strong>, deeply engaged in the development of the{" "}
              <strong>Examination Board Management System</strong>. Based in Bhopal, MP, I focus on building robust and scalable applications using a
              modern full-stack approach.
            </p>
            <p>
              My academic foundation includes a BCA from <strong>Makhanlal Chaturvedi University</strong>, and I am currently pursuing my MCA from the
              same institution. I am passionate about <strong>Clean Architecture</strong>, <strong>Minimal APIs</strong>, and creating efficient,
              reusable UI components that enhance user experience and maintainability.
            </p>
            <div className="about-details">
              <div className="detail-item">
                <div className="detail-icon">📍</div>
                <div className="detail-info">
                  <span>Location</span>
                  <strong>Bhopal, MP</strong>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-icon">🎓</div>
                <div className="detail-info">
                  <span>Education</span>
                  <strong>MCA (Pursuing)</strong>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-info">
                  <span>Email</span>
                  <strong>shivammish2122@gmail.com</strong>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-icon">💼</div>
                <div className="detail-info">
                  <span>Status</span>
                  <strong>Junior Developer</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
