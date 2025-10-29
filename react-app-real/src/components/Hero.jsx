
import React from "react";
import HeroCards from "./HeroCards";
import defaultHeroImg from "../assets/images/front-page-img.png";
import defaultHeroData from "../data/heroCards.json";


export default function Hero({
  title = "Discover Your Dream Property with Estatein",
  description = "Your journey to finding the perfect property begins here. Explore our listings to find the home that matches your dreams.",
  image = defaultHeroImg,
  data = defaultHeroData,
  showButtons = true,
}) {
  return (
    <main className="hero-section">
      <div className="hero-content">
        <div className="hero-headings">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        {showButtons && (
          <div className="hero-buttons">
            <button className="btn-secondary">Learn More</button>
            <button className="btn-primary">Browse Properties</button>
          </div>
        )}

        <HeroCards data={data} />
      </div>

      <div className="hero-image">
        <img src={image} alt={title} />
      </div>
    </main>
  );
}
