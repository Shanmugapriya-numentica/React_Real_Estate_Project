import React, { useEffect, useState } from "react";
import "../assets/css/common_styles.css";
import "../assets/css/index.css";
import "../assets/css/properties.css";

import TopHeader from "../components/TopHeader";
import Footer from "../components/Footer";

import propertiesData from "../data/properties.json";


import property1 from "../assets/images/Image.png";
import property2 from "../assets/images/Image (1).png";
import property3 from "../assets/images/Image (2).png";

export default function Properties() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);

  const [filters, setFilters] = useState({
    location: "Location",
    type: "Property Type",
    price: "Pricing Range",
    size: "Property Size",
    buildYear: "Build Year",
  });

  useEffect(() => {

    const propertyImages = [property1, property2, property3];
    const loaded = propertiesData.map((p, index) => ({
      ...p,
      price: Number(p.price),
      size: Number(p.size),
      buildYear: Number(p.buildYear),
      image: propertyImages[index % propertyImages.length],
    }));

    setProperties(loaded);
    setFilteredProperties(loaded);
  }, []);



  useEffect(() => {
    let result = [...properties];

    if (filters.location !== "Location") {
      result = result.filter((p) => p.location === filters.location);
    }
    if (filters.type !== "Property Type") {
      result = result.filter((p) => p.type === filters.type);
    }
    if (filters.price !== "Pricing Range") {
      if (filters.price === "$100k–$200k")
        result = result.filter((p) => p.price >= 10000 && p.price < 20000);
      if (filters.price === "$200k–$500k")
        result = result.filter((p) => p.price >= 20000 && p.price <= 50000);
    }
    if (filters.size !== "Property Size") {
      if (filters.size === "500–1000 sq.ft")
        result = result.filter((p) => p.size >= 500 && p.size < 1000);
      if (filters.size === "1000–2000 sq.ft")
        result = result.filter((p) => p.size >= 1000 && p.size <= 2000);
    }
    if (filters.buildYear !== "Build Year") {
      result = result.filter((p) => p.buildYear === Number(filters.buildYear));
    }

    setFilteredProperties(result);
  }, [filters, properties]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <TopHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <section className="content-section">
        <h2 className="content-heading">Find Your Dream Property</h2>
        <p className="content-para">
          Welcome to Estatein, where your dream property awaits in every corner of our beautiful world.
          Explore our curated selection of properties, each offering a unique
          story and a chance to redefine your life. With categories
          to suit every dreamer, your journey     </p>
      </section>

      <section className="search-section">
        <div className="search-container">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for a Property"
              onChange={(e) => {
                const term = e.target.value.toLowerCase();
                const filtered = properties.filter((p) =>
                  p.title.toLowerCase().includes(term)
                );
                setFilteredProperties(filtered);
              }}
            />
            <button className="btn-primary">
              <i className="fas fa-search"></i> Find Property
            </button>
          </div>

          <div className="filter-row">
            {/* Location */}
            <div className="filter">
              <i className="fa-solid fa-location-dot"></i>
              <select
                value={filters.location}
                onChange={(e) => handleFilterChange("location", e.target.value)}
              >
                <option>Location</option>
                <option>New York</option>
                <option>Los Angeles</option>
              </select>
            </div>

            {/* Property Type */}
            <div className="filter">
              <i className="fa-solid fa-house"></i>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange("type", e.target.value)}
              >
                <option>Property Type</option>
                <option>Apartment</option>
                <option>Villa</option>
              </select>
            </div>

            {/* Pricing Range */}
            <div className="filter">
              <i className="fa-solid fa-sack-dollar"></i>
              <select
                value={filters.price}
                onChange={(e) => handleFilterChange("price", e.target.value)}
              >
                <option>Pricing Range</option>
                <option>$100k–$200k</option>
                <option>$200k–$500k</option>
              </select>
            </div>

            {/* Property Size */}
            <div className="filter">
              <i className="fa-solid fa-box-open"></i>
              <select
                value={filters.size}
                onChange={(e) => handleFilterChange("size", e.target.value)}
              >
                <option>Property Size</option>
                <option>500–1000 sq.ft</option>
                <option>1000–2000 sq.ft</option>
              </select>
            </div>

            {/* Build Year */}
            <div className="filter">
              <i className="fa-solid fa-calendar-days"></i>
              <select
                value={filters.buildYear}
                onChange={(e) => handleFilterChange("buildYear", e.target.value)}
              >
                <option>Build Year</option>
                <option>2020</option>
                <option>2015</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="property-details-section">
        <div className="property-details-text">
          <div className="property-text">
            <h2 className="property-heading">Discover a World of Possibilities</h2>
            <p className="property-para">
              Our portfolio of properties is as diverse as your dreams.
              Explore the following categories to find the perfect property that
              resonates with your vision of home     </p>
          </div>
        </div>

        <div className="property-cards">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <article key={property.id} className="property-card">
                <img src={property.image} alt={property.title} />
                <div className="property-card-content">
                  <div className="property-card-heading">
                    <h2>{property.title}</h2>
                    <p>
                      {property.description} <a href="#">Read More</a>
                    </p>
                  </div>
                  <div className="property-card-info">
                    {property.bedrooms}-bedrooms
                  </div>
                  <div className="property-card-footer">
                    <p>Price ${property.price}</p>
                    <button className="btn-primary">View Property Details</button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <p>No properties match your filters.</p>
          )}
        </div>
      </section>

      <section className="content-section">
        <h2 className="content-heading">Let's Make it Happen</h2>
        <p className="content-para">
          Ready to take the first step toward your dream property? Fill out the form
          below, and our real estate wizards will work their magic to find your
          perfect match. Don't wait; let's embark on this exciting journey together.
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
                <label htmlFor="phone">Phone</label>
                <input type="text" id="phone" placeholder="Enter your number" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Enter your email" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="location">Preferred Location</label>
                <select id="location">
                  <option value="">Select Location</option>
                  <option>New York</option>
                  <option>Los Angeles</option>
                  <option>Chicago</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="property-type">Property Type</label>
                <select id="property-type">
                  <option value="">Select Property Type</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Office</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="bathrooms">No. of Bathrooms</label>
                <select id="bathrooms">
                  <option value="">Select Bathrooms</option>
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4+</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="bedrooms">No. of Bedrooms</label>
                <select id="bedrooms">
                  <option value="">Select Bedrooms</option>
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4+</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label htmlFor="budget">Budget</label>
                <select id="budget">
                  <option value="">Select your budget</option>
                  <option value="under500k">Under $500,000</option>
                  <option value="500k-1m">$500,000 - $1,000,000</option>
                  <option value="1m-2m">$1,000,000 - $2,000,000</option>
                  <option value="above2m">Above $2,000,000</option>
                </select>
              </div>

              <div className="form-group half-width">
                <label>Preferred Contact Method</label>
                <div className="contact-inputs">
                  <div className="contact-box">
                    <i className="fa-solid fa-phone"></i>
                    <input type="text" placeholder="Enter your number" />
                  </div>
                  <div className="contact-box">
                    <i className="fa-solid fa-envelope"></i>
                    <input type="email" placeholder="Enter your email" />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                placeholder="Enter your message here..."
              ></textarea>
            </div>

            <div className="form-agreement-submit">
              <div className="form-agreement">
                <label>
                  <input type="checkbox" required /> I agree to the{" "}
                  <a href="#">Terms & Conditions</a> and{" "}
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
