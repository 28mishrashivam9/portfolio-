import React from "react";
import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">Shivam Mishra</div>
          <div className="footer-social">
            <a href="mailto:shivam@example.com" className="social-link" title="Email">
              📧
            </a>
            <a href="#" className="social-link" title="LinkedIn">
              💼
            </a>
            <a href="#" className="social-link" title="GitHub">
              💻
            </a>
          </div>
          <p className="footer-text">© {new Date().getFullYear()} Shivam Mishra. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
