// src/components/TopHeader.jsx
import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/Logo.png";

export default function TopHeader({ menuOpen, setMenuOpen }) {
  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <>
      <section className="firstline-in-site">
        ✨Discover Your Dream Property with Estatein{" "}
        <a href="#" className="learn-more-link">Learn More</a>
      </section>

      {/* Header */}
      <header className="site-header">
        <Link to="/" className="logo">
          <img src={logo} alt="Estatein Logo" />
        </Link>

        <nav className={`main-nav ${menuOpen ? "show-menu" : ""}`}>
          <ul className={`nav-list ${menuOpen ? "show-menu" : ""}`}>
            <li><Link to="/" className="active">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/properties">Properties</Link></li>
            <li><Link to="/services">Services</Link></li>
          </ul>

          <Link to="/contact" className={`contact-us ${menuOpen ? "show-menu" : ""}`}>
            Contact Us
          </Link>
        </nav>

        <div className="menu-toggle" onClick={toggleMenu} role="button" aria-label="Toggle menu">
          <i className="fa fa-bars" aria-hidden="true"></i>
        </div>
      </header>
    </>
  );
}
