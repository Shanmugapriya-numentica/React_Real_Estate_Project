import React, { useState }  from "react";
import "../assets/css/common_styles.css";
import "../assets/css/contact.css";

import TopHeader from "../components/TopHeader";
import Footer from "../components/Footer";

import contactImg1 from "../assets/images/contact/Container.png";
import contactImg2 from "../assets/images/contact/Container_1.png";
import contactImg3 from "../assets/images/contact/Container_2.png";
import contactImg4 from "../assets/images/contact/Container_3.png";

import photo1 from "../assets/images/contact/Image.png";
import photo2 from "../assets/images/contact/Image_1.png";
import photo3 from "../assets/images/contact/Image_2.png";
import photo4 from "../assets/images/contact/Image_3.png";
import photo5 from "../assets/images/contact/Image_4.png";
import photo6 from "../assets/images/contact/Image_5.png";

export default function About() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
     <TopHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <section className="content-section">
        <h2 className="content-heading">Get in Touch with Estatein</h2>
        <p className="content-para">
          Welcome to Estatein's Contact Us page. We're here to assist you with any inquiries, requests, or feedback you
          may have. Whether you're looking to buy or sell a property, explore investment opportunities, or simply want
          to connect, we're just a message away. Reach out to us, and let's start a conversation.
        </p>
      </section>

      <section className="info-grid-section">
        <div className="info-grid">
          <div className="info-card">
            <div className="info-arrow">&#8599;</div>
            <img src={contactImg1} alt="Find Home Icon" className="info-icon" />
            <p className="info-text">info@estatein.com</p>
          </div>

          <div className="info-card">
            <div className="info-arrow">&#8599;</div>
            <img src={contactImg2} alt="Property Value Icon" className="info-icon" />
            <p className="info-text">+1 (123) 456-7890</p>
          </div>

          <div className="info-card">
            <div className="info-arrow">&#8599;</div>
            <img src={contactImg3} alt="Management Icon" className="info-icon" />
            <p className="info-text">Main Headquarters</p>
          </div>

          <div className="info-card">
            <div className="info-arrow">&#8599;</div>
            <img src={contactImg4} alt="Decision Icon" className="info-icon" />
            <p className="info-text">Instagram LinkedIn Facebook</p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="content-heading">Let's Connect</h2>
        <p className="content-para">
          We're excited to connect with you and learn more about your real estate goals. Use the form below to get in
          touch with Estatein. Whether you're a prospective client, partner, or simply curious about our services, we're
          here to answer your questions and provide the assistance you need.
        </p>
      </section>

      <section className="inquiry-section">
        <div className="inquiry-container">
          <form className="inquiry-form" action="#">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="fname">First Name</label>
                <input type="text" id="fname" placeholder="Your first name" />
              </div>

              <div className="form-group">
                <label htmlFor="lname">Last Name</label>
                <input type="text" id="lname" placeholder="Your last name" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Enter your email" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input type="text" id="phone" placeholder="Enter your number" />
              </div>

              <div className="form-group">
                <label htmlFor="bathrooms">Inquiry Type</label>
                <select id="bathrooms">
                  <option value="">Select Inquiry Type</option>
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4+</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="bedrooms">How Did You Hear About Us?</label>
                <select id="bedrooms">
                  <option value="">Select</option>
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4+</option>
                </select>
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="message">Message</label>
              <textarea id="message" placeholder="Enter your message here..."></textarea>
            </div>

            <div className="form-agreement-submit">
              <div className="form-agreement">
                <label>
                  <input type="checkbox" required />
                  I agree to the <a href="#">Terms & Conditions</a> and{" "}
                  <a href="#">Privacy Policy</a>.
                </label>
              </div>
              <div className="form-submit">
                <button type="submit" className="btn-primary">
                  Send Your Message
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>


      <section className="content-section">
        <h2 className="content-heading">Discover Our Office Locations</h2>
        <p className="content-para">
          Estatein is here to serve you across multiple locations. Whether you're looking to meet our team, discuss real
          estate opportunities, or simply drop by for a chat, we have offices conveniently located to serve your needs.
          Explore the categories below to find the Estatein office nearest to you.
        </p>
      </section>

      <section className="content-section-1">
        <div className="three-locations">
          <div className="location-box-1">All</div>
          <div className="location-box">Regional</div>
          <div className="location-box">International</div>
        </div>
      </section>

      <section className="contact-locations">
        {[1, 2].map((item, index) => (
          <div key={index} className="contact-locations-content">
            <p className="contact-location-text">Main Headquarters</p>
            <h4 className="contact-location-sub-heading">123 Estatein Plaza, City Center, Metropolis</h4>
            <p className="content-para">
              Our main headquarters serve as the heart of Estatein. Located in the bustling city center, this is where
              our core team of experts operates, driving the excellence and innovation that define us.
            </p>
            <div className="contact-mail-phone">
              <p className="contact-communications">
                <i className="fa fa-envelope" aria-hidden="true"></i>info@estatein.com
              </p>
              <p className="contact-communications">
                <i className="fa fa-phone" aria-hidden="true"></i>+1 (123) 456-7890
              </p>
              <p className="contact-communications">
                <i className="fa fa-map-marker" aria-hidden="true"></i>Metropolis
              </p>
            </div>
            <button type="submit" className="contact-location-btn">
              Get Direction
            </button>
          </div>
        ))}
      </section>

      {/* Gallery */}
      <section className="contact-photos-section">
        <div className="contact-imgs-four-photos">
          <div className="contact-img-photos">
            <img src={photo1} alt="image" className="section-img" />
            <img src={photo2} alt="image" className="section-img" />
          </div>

          <div className="contact-img-photos-2">
            <img src={photo3} alt="image" className="section-img" />
            <div className="contact-img-photos-2-small-imgs">
              <img src={photo4} alt="image" className="section-img-1" />
              <img src={photo5} alt="image" className="section-img-1" />
            </div>
          </div>
        </div>

        <div className="contact-imgs-with-text">
          <div className="photos-text">
            <h4 className="connect-heading">Explore Estatein's World</h4>
            <p className="connect-para">
              Step inside the world of Estatein, where professionalism meets warmth, and expertise meets passion. Our
              gallery offers a glimpse into our team and workspaces, inviting you to get to know us better.
            </p>
          </div>
          <div className="photo-in-col">
            <img src={photo6} alt="image" className="section-img" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
            <button className="btn-primary">Explore Properties</button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
