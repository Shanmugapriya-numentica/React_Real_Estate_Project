import React, { useState } from "react";
import "../assets/css/common_styles.css";
import "../assets/css/service.css";

import TopHeader from "../components/TopHeader";
import Footer from "../components/Footer";

// Images
import iconHome from "../assets/images/Icon_Home.png";
import iconValues from "../assets/images/Icon_values.png";
import iconManagement from "../assets/images/Icon_management.png";
import iconDecision from "../assets/images/Icon_decision.png";
import containerImg from "../assets/images/service/Container.png";
import container3 from "../assets/images/service/Container-3.png";

export default function Services() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>

      <TopHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />


      <section className="content-section">
        <h2 className="content-heading">Elevate Your Real Estate Experience</h2>
        <p className="content-para">
          Welcome to Estatein, where your real estate aspirations meet expert
          guidance. Explore our comprehensive range of services, each designed
          to cater to your unique needs and dreams.
        </p>
      </section>


      <section className="info-grid-section">
        <div className="info-grid">
          {[
            { icon: iconHome, text: "Find Your Dream Home" },
            { icon: iconValues, text: "Unlock Property Value" },
            { icon: iconManagement, text: "Effortless Property Management" },
            { icon: iconDecision, text: "Smart Investments, Informed Decisions" },
          ].map((item, index) => (
            <div className="info-card" key={index}>
              <div className="info-arrow">&#8599;</div>
              <img src={item.icon} alt={item.text} className="info-icon" />
              <p className="info-text">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section">
        <h2 className="content-heading">Unlock Property Value</h2>
        <p className="content-para">
          Selling your property should be a rewarding experience, and at
          Estatein, we make sure it is. Our Property Selling Service is designed
          to maximize the value of your property, ensuring you get the best deal
          possible. Explore the categories below to see how we can help you at
          every step of your selling journey.
        </p>
      </section>

      <section className="service-section">
        <div className="service-details-boxes">
          {[1, 2, 3].map((_, index) => (
            <div className="service-boxes" key={index}>
              <div className="up">
                <img src={containerImg} alt="Valuation Mastery" />
                Valuation Mastery
              </div>
              <div className="down">
                <p>
                  Discover the true worth of your property with our expert
                  valuation services.
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="service-details-boxes-down">
          <div className="service-boxes-down-first">
            <div className="up">
              <img src={container3} alt="Closing Success" />
              Closing Success
            </div>
            <div className="down">
              <p>
                A successful sale is not complete until the closing. We guide
                you through the intricate closing process.
              </p>
            </div>
          </div>

          <div className="service-boxes-down-second">
            <div className="up-2">
              Unlock the Value of Your Property Today
              <button className="learn-more-btn">Learn More</button>
            </div>
            <div className="down">
              <p>
                Ready to unlock the true value of your property? Explore our
                Property Selling Service categories and let us help you achieve
                the best deal possible for your valuable asset.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="content-heading">Effortless Property Management</h2>
        <p className="content-para">
          Owning a property should be a pleasure, not a hassle. Estatein's
          Property Management Service takes the stress out of property
          ownership, offering comprehensive solutions tailored to your needs.
          Explore the categories below to see how we can make property
          management effortless for you.
        </p>
      </section>

      <section className="service-section">
        <div className="service-details-boxes">
          {[1, 2, 3].map((_, index) => (
            <div className="service-boxes" key={index}>
              <div className="up">
                <img src={containerImg} alt="Valuation Mastery" />
                Valuation Mastery
              </div>
              <div className="down">
                <p>
                  Discover the true worth of your property with our expert
                  valuation services.
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="service-details-boxes-down">
          <div className="service-boxes-down-first">
            <div className="up">
              <img src={container3} alt="Closing Success" />
              Closing Success
            </div>
            <div className="down">
              <p>
                A successful sale is not complete until the closing. We guide
                you through the intricate closing process.
              </p>
            </div>
          </div>

          <div className="service-boxes-down-second">
            <div className="up-2">
              Unlock the Value of Your Property Today
              <button className="learn-more-btn">Learn More</button>
            </div>
            <div className="down">
              <p>
                Ready to unlock the true value of your property? Explore our
                Property Selling Service categories and let us help you achieve
                the best deal possible for your valuable asset.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="new-service-section">
        <div className="service-left-text">
          <h2>Professional Property Solutions</h2>
          <p>
            We provide end-to-end services tailored to your real estate goals —
            whether you're buying, selling, or managing. Trust our expertise to
            simplify your journey.
          </p>

          <div className="left-new-box">
            <h3>Property Management Excellence</h3>
            <p>
              Explore our Property Management Service categories and let us
              handle the complexities while you enjoy the benefits of property
              ownership.
            </p>
            <button className="learn-more-btn">Learn More</button>
          </div>
        </div>

        <div className="service-right-boxes">
          {[1, 2, 3, 4].map((_, index) => (
            <div className="service-boxes" key={index}>
              <div className="up">
                <img
                  src={index % 2 === 1 ? container3 : containerImg}
                  alt="Service"
                />
                {index % 2 === 1
                  ? "Negotiation Wizardry"
                  : "Strategic Marketing"}
              </div>
              <div className="down">
                <p>
                  {index % 2 === 1
                    ? "Get the best value with our skilled negotiation professionals guiding every transaction."
                    : "Reach the right buyers with our targeted marketing campaigns and expert exposure tactics."}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="connect-section">
        <div className="connect-container">
          <div className="connect-text">
            <h2 className="connect-heading">
              Start Your Real Estate Journey Today
            </h2>
            <p className="connect-para">
              Your dream property is just a click away. Whether you're looking
              for a new home, a strategic investment, or expert real estate
              advice, Estatein is here to assist you every step of the way. Take
              the first step towards your real estate goals and explore our
              available properties or get in touch with our team for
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
