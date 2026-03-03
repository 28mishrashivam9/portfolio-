import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { useTheme } from "../context/ThemeContext";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, colorScheme, toggleTheme, setColorScheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const colorOptions: { name: string; value: "indigo" | "bhagwa" | "emerald" | "rose" | "cyan" | "gold" | "deepsea" }[] = [
    { name: "Deep Sea", value: "deepsea" },
    { name: "Gold", value: "gold" },
    { name: "Saffron", value: "bhagwa" },
    { name: "Indigo", value: "indigo" },
    { name: "Emerald", value: "emerald" },
    { name: "Rose", value: "rose" },
    { name: "Cyan", value: "cyan" },
  ];

  return (
    <>
      <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <a href="#hero" className="nav-logo-link">
            <div className="nav-logo-icon">
              <svg viewBox="0 0 100 100" className="logo-svg">
                <defs>
                  <linearGradient id="grad-main" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" /> {/* Indigo */}
                    <stop offset="50%" stopColor="#06b6d4" /> {/* Cyan */}
                    <stop offset="100%" stopColor="#f43f5e" /> {/* Rose */}
                  </linearGradient>
                  <filter id="logo-glow">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                {/* Abstract Geometric Base */}
                <path
                  d="M50 10 L85 30 L85 70 L50 90 L15 70 L15 30 Z"
                  fill="none"
                  stroke="url(#grad-main)"
                  strokeWidth="8"
                  strokeLinejoin="round"
                  className="logo-base"
                />
                {/* Interlocking Monogram - Pro Style */}
                <path
                  d="M35 45 L50 35 L65 45 M35 55 L50 65 L65 55"
                  fill="none"
                  stroke="url(#grad-main)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  className="logo-accent"
                />
                <text
                  x="50"
                  y="58"
                  textAnchor="middle"
                  fill="white"
                  fontSize="24"
                  fontWeight="900"
                  fontFamily="var(--font-display)"
                  className="logo-text-center"
                >
                  SM
                </text>
              </svg>
            </div>
            <span className="nav-logo-text">Shivam Mishra</span>
          </a>
          <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
            <li>
              <a href="#about" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                About
              </a>
            </li>
            <li>
              <a href="#skills" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Skills
              </a>
            </li>
            <li>
              <a href="#experience" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Experience
              </a>
            </li>
            <li>
              <a href="#projects" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Contact
              </a>
            </li>
          </ul>
          <div className={`nav-toggle ${isMenuOpen ? "active" : ""}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <div className="theme-controls">
        <button className="theme-toggle" onClick={toggleTheme} title="Toggle Dark/Light Mode">
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
        <div className="color-picker">
          <button className="color-picker-btn" title="Change Color Theme">
            🎨
          </button>
          <div className="color-options">
            {colorOptions.map((option) => (
              <div
                key={option.value}
                className={`color-option ${colorScheme === option.value ? "active" : ""}`}
                data-color={option.value}
                title={option.name}
                onClick={() => setColorScheme(option.value)}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
