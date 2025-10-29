
import React from "react";
import HeroCards from "./HeroCards";
import heroImg from "../assets/images/front-page-img.png";
import heroData from "../data/heroCards.json"; 

export default function HeroTwo() {
  return (
    <main className="hero-section">
      <div className="hero-content">
        <div className="hero-headings">
          <h1>Our Journey</h1>
          <p>Our story is one of continuous growth and evolution. 
            We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary. Over the years, we've expanded our reach, 
            forged valuable partnerships, and gained the trust of countless clients.</p>
        </div>
     
        <HeroCards data={heroData} />
      </div>

      <div className="hero-image">
        <img src={heroImg} alt="Hero" />
      </div>
    </main>
  );
}