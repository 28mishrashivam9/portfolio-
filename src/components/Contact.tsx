import React from "react";
import "./Contact.css";

const Contact: React.FC = () => {
  const contactMethods = [
    {
      icon: "📧",
      label: "Email",
      value: "shivammish2122@gmail.com",
      link: "mailto:shivammish2122@gmail.com",
    },
    {
      icon: "📱",
      label: "Contact",
      value: "7879974789",
      link: "tel:7879974789",
    },
    {
      icon: "📍",
      label: "Location",
      value: "Bhopal, MP",
      link: "#",
    },
  ];

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Feel free to reach out for collaborations or inquiries</p>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Connect With Me</h3>
            <p>
              I am available for opportunities involving full-stack development, C# .NET, or React projects. Let's build something great together.
            </p>
            <div className="contact-methods">
              {contactMethods.map((method, index) => (
                <a key={index} href={method.link} className="contact-method">
                  <div className="contact-method-icon">{method.icon}</div>
                  <div className="contact-method-info">
                    <span>{method.label}</span>
                    <strong>{method.value}</strong>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" placeholder="Name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input type="email" id="email" placeholder="Email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea id="message" placeholder="Tell me about your project..." required></textarea>
            </div>
            <button type="submit" className="btn-submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
