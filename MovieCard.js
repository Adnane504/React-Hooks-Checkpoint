import React from "react";

function MovieCard({ title, description, posterURL, rating }) {
  return (
    <div
      style={{
        width: "280px",
        margin: "15px",
        padding: "15px",
        borderRadius: "10px",
        backgroundColor: "#fff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <img
        src={posterURL}
        alt={title}
        style={{
          width: "100%",
          height: "350px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
      />

      <h2>{title}</h2>

      <p>{description}</p>

      <p>
        <strong>Rating:</strong> ⭐ {rating}/10
      </p>
    </div>
  );
}

export default MovieCard;