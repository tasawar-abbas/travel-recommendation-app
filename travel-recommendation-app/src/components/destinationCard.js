import React from "react";

function DestinationCard({ destination }) {
  return (
    <div className="card">
      <img src={destination.image} alt={destination.name} />
      <h2>{destination.name}</h2>
      <p>{destination.description}</p>
      <span className="tag">{destination.type}</span>
    </div>
  );
}

export default DestinationCard;
