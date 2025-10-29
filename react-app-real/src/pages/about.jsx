
import React, { useState } from "react";
import "../assets/css/common_styles.css";
import "../assets/css/index.css";
import "../assets/css/about_us.css";

import TopHeader from "../components/TopHeader";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

import heroData from "../data/heroCards.json";
import aboutHeroImg from "../assets/images/about_us/about-us.png";
import trustIcon from "../assets/images/about_us/trust.png";
import team1 from "../assets/images/about_us/Image.png";
import team2 from "../assets/images/about_us/Image (1).png";
import team3 from "../assets/images/about_us/Image (2).png";
import team4 from "../assets/images/about_us/Image (3).png";

export default function About() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <TopHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <Hero
        title="Our Journey"
        description="Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary. Over the years, we've expanded our reach, forged valuable partnerships, and gained the trust of countless clients."
        image={aboutHeroImg}
        data={heroData}
        showButtons={false}
      />

      <section className="values-section">
        <div className="values-container">
          <div className="values-text">
            <h2 className="values-heading">Our Values</h2>
            <p className="values-para">
              Our story is one of continuous growth and evolution. We started as
              a small team with big dreams, determined to create a real estate
              platform that transcended the ordinary.
            </p>
          </div>

          <div className="values-cards-wrapper">
            <div className="values-cards">
              {[
                { title: "Trust", desc: "Trust is the cornerstone of every successful real estate transaction." },
                { title: "Excellence", desc: "We set the bar high for ourselves. From the properties we list to the services we provide." },
                { title: "Client-Centric", desc: "Your dreams and needs are at the center of our universe. We listen, understand." },
                { title: "Our Commitment", desc: "We are dedicated to providing you with the highest level of service, professionalism, and support." },
              ].map((value, i) => (
                <article key={i} className="value-card">
                  <div className="value-card-top">
                    <img src={trustIcon} alt={`${value.title} Icon`} />
                    <h3>{value.title}</h3>
                  </div>
                  <p className="value-card-desc">{value.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="section-header">
          <div className="section-header-text">
            <h2 className="section-heading">Our Achievements</h2>
            <p className="section-para">
              Our story is one of continuous growth and evolution. We started as
              a small team with big dreams, determined to create a real estate
              platform that transcended the ordinary.
            </p>
          </div>
          <div className="section-header-action">
            <button className="btn-secondary">View All FAQ’s</button>
          </div>
        </div>

        <div className="section-cards">
          {[
            {
              heading: "3+ Years of Excellence",
              desc: "With over 3 years in the industry, we've amassed a wealth of knowledge and experience, becoming a go-to resource for all things real estate.",
            },
            {
              heading: "Happy Clients",
              desc: "Our greatest achievement is the satisfaction of our clients. Their success stories fuel our passion for what we do.",
            },
            {
              heading: "Industry Recognition",
              desc: "We've earned the respect of our peers and industry leaders, with accolades and awards that reflect our commitment to excellence.",
            },
          ].map((item, i) => (
            <article key={i} className="section-card">
              <div className="section-card-content">
                <div className="section-card-heading">
                  <h2>{item.heading}</h2>
                  <p>{item.desc}</p>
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

      <section className="content-section">
        <h2 className="content-heading">Navigating the Estatein Experience</h2>
        <p className="content-para">
          At Estatein, we've designed a straightforward process to help you find
          and purchase your dream property with ease. Here's a step-by-step
          guide to how it all works.
        </p>
      </section>

      <section className="content-section">
        <h2 className="content-heading">Meet the Estatein Team</h2>
        <p className="content-para">
          At Estatein, our success is driven by the dedication and expertise of
          our team. Get to know the people behind our mission to make your real
          estate dreams a reality.
        </p>
      </section>

      <section className="team-section">
        <div className="team-container">
          {[team1, team2, team3, team4].map((img, i) => (
            <article key={i} className="team-card">
              <img src={img} alt="profile_pic" className="team-photo" />
              <a href="#" className="team-social">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <p className="team-name">Max Mitchell</p>
              <p className="team-role">Founder</p>
              <input type="text" className="team-chat" placeholder="Say Hello 👋" />
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <h2 className="content-heading">Our Valued Clients</h2>
        <p className="content-para">
          At Estatein, we have had the privilege of working with a diverse range
          of clients across various industries. Here are some of the clients
          we've had the pleasure of serving.
        </p>
      </section>

      <section className="client-section">
        <div className="client-container">
          {[
            {
              since: "Since 2019",
              company: "ABC Corporation",
              domain: "Commercial Real Estate",
              category: "Luxury Home Development",
              feedback:
                "Estatein's expertise in finding the perfect office space for our expanding operations was invaluable. They truly understand our business needs.",
            },
            {
              since: "Since 2020",
              company: "XYZ Holdings",
              domain: "Residential Real Estate",
              category: "Luxury Villas",
              feedback:
                "Estatein helped us discover the ideal property for our premium housing project — seamless from start to finish!",
            },
          ].map((client, i) => (
            <article key={i} className="client-card">
              <div className="client-meta">
                <div>
                  <p className="meta-label">{client.since}</p>
                  <p className="meta-value">{client.company}</p>
                </div>
                <div>
                  <button className="btn-secondary-site">Visit site</button>
                </div>
                <div>
                  <p className="meta-label">Domain</p>
                  <p className="meta-value">{client.domain}</p>
                </div>
                <div>
                  <p className="meta-label">Category</p>
                  <p className="meta-value">{client.category}</p>
                </div>
              </div>

              <div className="client-feedback">
                <p className="meta-label">What They Said 🤗</p>
                <p className="meta-value">{client.feedback}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="connect-section">
        <div className="connect-container">
          <div className="connect-text">
            <h2 className="connect-heading">Start Your Real Estate Journey Today</h2>
            <p className="connect-para">
              Your dream property is just a click away. Whether you're looking
              for a new home, a strategic investment, or expert real estate
              advice, Estatein is here to assist you every step of the way.
              Take the first step towards your real estate goals and explore our
              available properties or get in touch with our team for personalized
              assistance.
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
