
import React from "react";

export default function HeroCards({ data = [], className = "" }) {
  return (
    <div className={`hero-cards ${className}`}>
      {data.map((card, index) => (
        <div key={index} className="card">
          <div className="card-number">{card.number}</div>
          <div className="card-label">{card.label}</div>
        </div>
      ))}
    </div>
  );
}
