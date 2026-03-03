import React, { useState, useEffect, useRef } from "react";
import "./Hero.css";

interface CounterProps {
  target: number;
  duration?: number;
}

const Counter: React.FC<CounterProps> = ({ target, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          animate();
        }
      },
      { threshold: 0.5 },
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    const animate = () => {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic
        setCount(Math.floor(easedProgress * target));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(target);
        }
      };
      window.requestAnimationFrame(step);
    };

    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={countRef}>{count}</span>;
};

const Hero: React.FC = () => {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span>Full Stack Developer</span>
            </div>
            <h1 className="hero-title">
              Hi, I'm Shivam
              <span>Building Enterprise Solutions</span>
            </h1>
            <p className="hero-description">
              Specializing in <strong>Clean Architecture</strong>, <strong>C#/.NET</strong>, and <strong>React</strong> to build high-performance{" "}
              <strong>enterprise solutions</strong>. Delivering efficient end-to-end Full Stack systems.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">
                <span>📧</span> Get In Touch
              </a>
              <a href="#projects" className="btn btn-secondary">
                <span>💼</span> View Projects
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">
                  <Counter target={3} />+
                </div>
                <div className="stat-label">Months Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">
                  <Counter target={10} />+
                </div>
                <div className="stat-label">Core Skills</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">
                  <Counter target={100} />%
                </div>
                <div className="stat-label">Dedication</div>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrapper">
              <div className="hero-image">&lt;/&gt;</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
