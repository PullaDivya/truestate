import React from "react";

export default function SortingDropdown({ sort, setSort }) {
  return (
    <div className="sorting-box">
      <label>Sort By:</label>
      <select
        value={`${sort.sortBy}|${sort.sortOrder}`}
        onChange={(e) => {
          const [sortBy, sortOrder] = e.target.value.split("|");
          setSort({ sortBy, sortOrder });
        }}
      >
        <option value="Date|desc">Date (Newest First)</option>
        <option value="Date|asc">Date (Oldest First)</option>

        <option value="Quantity|asc">Quantity (Low → High)</option>
        <option value="Quantity|desc">Quantity (High → Low)</option>

        <option value="Customer Name|asc">Customer Name (A → Z)</option>
        <option value="Customer Name|desc">Customer Name (Z → A)</option>

        <option value="Final Amount|asc">Final Amount (Low → High)</option>
        <option value="Final Amount|desc">Final Amount (High → Low)</option>
      </select>
    </div>
  );
}
