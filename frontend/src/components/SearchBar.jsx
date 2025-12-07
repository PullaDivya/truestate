import React from "react";

export default function SearchBar({ q, setQ }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={q}
        placeholder="Search by customer name or phone..."
        onChange={(e) => setQ(e.target.value)}
      />
    </div>
  );
}
