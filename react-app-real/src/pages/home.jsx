
import React, { useState } from "react";
import "../assets/css/common_styles.css";
import "../assets/css/index.css";

import TopHeader from "../components/TopHeader";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

import heroData from "../data/heroCards.json";
import iconHome from "../assets/images/Icon_Home.png";
import iconValues from "../assets/images/Icon_values.png";
import iconManagement from "../assets/images/Icon_management.png";
import iconDecision from "../assets/images/Icon_decision.png";
import property1 from "../assets/images/Image.png";
import property2 from "../assets/images/Image (1).png";
import property3 from "../assets/images/Image (2).png";
import testimonialImg from "../assets/images/Container2.png";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <TopHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <Hero />

      <section className="info-grid-section">
        <div className="info-grid">
          {[
            { icon: iconHome, text: "Find Your Dream Home" },
            { icon: iconValues, text: "Unlock Property Value" },
            { icon: iconManagement, text: "Effortless Property Management" },
            { icon: iconDecision, text: "Smart Investments, Informed Decisions" },
          ].map((item, i) => (
            <div key={i} className="info-card">
              <div className="info-arrow">&#8599;</div>
              <img src={item.icon} alt={item.text} className="info-icon" />
              <p className="info-text">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="property-details-section">
        <div className="property-details-text">
          <div className="property-text">
            <h2 className="property-heading">Featured Properties</h2>
            <p className="property-para">
              Explore our handpicked selection of featured properties. Each listing offers a glimpse into
              exceptional homes and investments available through Estatein. Click "View Details" for more
              information.
            </p>
          </div>
          <div className="view-all-properties">
            <button className="btn-secondary">View All Properties</button>
          </div>
        </div>

        <div className="property-cards">
          {[property1, property2, property3].map((img, i) => (
            <article key={i} className="property-card">
              <img src={img} alt="property-img" />
              <div className="property-card-content">
                <div className="property-card-heading">
                  <h2>
                    {[
                      "Seaside Serenity Villa",
                      "Metropolitan Haven",
                      "Rustic Retreat Cottage",
                    ][i]}
                  </h2>
                  <p>
                    {[
                      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... ",
                      "A chic and fully-furnished 2-bedroom apartment with panoramic city views... ",
                      "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community... ",
                    ][i]}
                    <a href="#">Read More</a>
                  </p>
                </div>
                <div className="property-card-info">3-bedrooms</div>
                <div className="property-card-footer">
                  <p>Price 20000</p>
                  <button className="btn-primary">View Property Details</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="cards-page-number">
          <p>01 of 60</p>
          <div className="arrows">
            <button className="arrow-btn">&#8592;</button>
            <button className="arrow-btn">&#8594;</button>
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="testimonials-header">
          <div className="testimonials-heading">
            <h2>What Our Clients Say</h2>
            <p>
              Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose
              Estatein for their real estate needs.
            </p>
          </div>
          <div className="testimonials-btn">
            <button className="btn-secondary">View All Testimonials</button>
          </div>
        </div>

        <div className="testimonials-cards">
          {["Exceptional Service!", "Efficient and Reliable", "Trusted Advisors"].map((title, i) => (
            <article key={i} className="testimonial-card">
              <img src={testimonialImg} alt="Client Testimonial" />
              <div className="testimonial-content">
                <h3>{title}</h3>
                <p>
                  {[
                    "Our experience with Estatein was outstanding. Their team's dedication and professionalism made finding our dream home a breeze. Highly recommended!",
                    "Estatein provided us with top-notch service. They helped us sell our property quickly and at a great price. We couldn't be happier with the results.",
                    "The Estatein team guided us through the entire buying process. Their knowledge and commitment to our needs were impressive. Thank you for your support!",
                  ][i]}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="testimonials-pagination">
          <p>01 of 60</p>
          <div className="pagination-arrows">
            <button className="arrow-btn">&#8592;</button>
            <button className="arrow-btn">&#8594;</button>
          </div>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="section-header">
          <div className="section-header-text">
            <h2 className="section-heading">Frequently Asked Questions</h2>
            <p className="section-para">
              Find answers to common questions about Estatein's services, property listings, and the real estate process.
              We're here to provide clarity and assist you every step of the way.
            </p>
          </div>
          <div className="section-header-action">
            <button className="btn-secondary">View All FAQ’s</button>
          </div>
        </div>

        <div className="section-cards">
          {[
            {
              q: "How do I search for properties on Estatein?",
              a: "Learn how to use our user-friendly search tools to find properties that match your criteria.",
            },
            {
              q: "What documents do I need to sell my property through Estatein?",
              a: "Find out about the necessary documentation for listing your property with us.",
            },
            {
              q: "How can I contact an Estatein agent?",
              a: "Discover the different ways you can get in touch with our experienced agents.",
            },
          ].map((item, i) => (
            <article key={i} className="section-card">
              <div className="section-card-content">
                <div className="section-card-heading">
                  <h2>{item.q}</h2>
                  <p>{item.a}</p>
                </div>
                <button className="btn-secondary section-card-action">Read More</button>
              </div>
            </article>
          ))}
        </div>

        <div className="cards-page-number">
          <p>01 of 60</p>
          <div className="arrows">
            <button className="arrow-btn">&#8592;</button>
            <button className="arrow-btn">&#8594;</button>
          </div>
        </div>
      </section>

      <section className="connect-section">
        <div className="connect-container">
          <div className="connect-text">
            <h2 className="connect-heading">Start Your Real Estate Journey Today</h2>
            <p className="connect-para">
              Your dream property is just a click away. Whether you're looking for a new home, a strategic investment,
              or expert real estate advice, Estatein is here to assist you every step of the way. Take the first step
              towards your real estate goals and explore our available properties or get in touch with our team for
              personalized assistance.
            </p>
          </div>
          <div className="connect-button">
            <button
              className="btn-primary"
              onClick={() => (window.location.href = "/properties")}
            >
              Explore Properties
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
} 