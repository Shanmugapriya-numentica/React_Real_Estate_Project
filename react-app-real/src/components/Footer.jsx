
import React from "react";
import footerLogo from "../assets/images/logo.png";

export default function Footer() {
  const footerColumns = [
    {
      title: "Home",
      links: ["Hero Section", "Features", "Properties", "Testimonials", "FAQ’s"],
    },
    {
      title: "About Us",
      links: ["Our Story", "Our Works", "How It Works", "Our Team", "Our Clients"],
    },
    {
      title: "Properties",
      links: ["Portfolio", "Categories", "Location"],
    },
    {
      title: "Services",
      links: ["Valuation Mastery", "Strategic Marketing", "Negotiation Wizardry", "Closing Success", "Property Management"],
    },
    {
      title: "Contact Us",
      links: ["Contact Form", "Our Offices"],
    },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-left">
          <img src={footerLogo} alt="Logo" className="footer-logo" />
          <form className="subscribe-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter Your email here" required />
          </form>
        </div>

        <div className="footer-links">
          {footerColumns.map((column, i) => (
            <div key={i} className="footer-column">
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link, j) => (
                  <li key={j}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-bottom-left">
          © 2025 Your Company. All rights reserved. | Terms & Conditions
        </p>
        <div className="footer-bottom-right">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-youtube"></i></a>
        </div>
      </div>
    </footer>
  );
}
