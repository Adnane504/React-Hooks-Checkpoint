import React from "react";

function Filter({ title, setTitle, rating, setRating }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        margin: "30px 0",
      }}
    >
      <input
        type="text"
        placeholder="Search by title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />

      <input
        type="number"
        min="0"
        max="10"
        placeholder="Minimum rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        style={{
          padding: "10px",
          width: "150px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}

export default Filter;