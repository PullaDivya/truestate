import React, { useState } from "react";

export default function FilterPanel({ filters, setFilters }) {
  const [localFilters, setLocalFilters] = useState(filters);

  function applyFilters() {
    setFilters(localFilters);
  }

  return (
    <div className="filter-panel">
      <h3>Filters</h3>

      {/* Customer Region */}
      <label>Customer Region</label>
      <input
        type="text"
        placeholder="e.g., North, South"
        value={localFilters.customerRegion.join(",")}
        onChange={(e) =>
          setLocalFilters({
            ...localFilters,
            customerRegion: e.target.value.split(",").map((item) => item.trim()),
          })
        }
      />

      {/* Gender */}
      <label>Gender</label>
      <input
        type="text"
        placeholder="Male, Female"
        value={localFilters.gender.join(",")}
        onChange={(e) =>
          setLocalFilters({
            ...localFilters,
            gender: e.target.value.split(",").map((item) => item.trim()),
          })
        }
      />

      {/* Age Range */}
      <label>Age Min</label>
      <input
        type="number"
        value={localFilters.ageMin}
        onChange={(e) =>
          setLocalFilters({
            ...localFilters,
            ageMin: e.target.value,
          })
        }
      />

      <label>Age Max</label>
      <input
        type="number"
        value={localFilters.ageMax}
        onChange={(e) =>
          setLocalFilters({
            ...localFilters,
            ageMax: e.target.value,
          })
        }
      />

      {/* Product Category */}
      <label>Product Category</label>
      <input
        type="text"
        placeholder="Electronics, Furniture"
        value={localFilters.productCategory.join(",")}
        onChange={(e) =>
          setLocalFilters({
            ...localFilters,
            productCategory: e.target.value.split(",").map((item) => item.trim()),
          })
        }
      />

      {/* Tags */}
      <label>Tags</label>
      <input
        type="text"
        placeholder="e.g., new, sale"
        value={localFilters.tags.join(",")}
        onChange={(e) =>
          setLocalFilters({
            ...localFilters,
            tags: e.target.value.split(",").map((item) => item.trim()),
          })
        }
      />

      {/* Payment Method */}
      <label>Payment Method</label>
      <input
        type="text"
        placeholder="UPI, Card"
        value={localFilters.paymentMethod.join(",")}
        onChange={(e) =>
          setLocalFilters({
            ...localFilters,
            paymentMethod: e.target.value.split(",").map((item) => item.trim()),
          })
        }
      />

      {/* Date Range */}
      <label>Date From</label>
      <input
        type="date"
        value={localFilters.dateFrom}
        onChange={(e) =>
          setLocalFilters({
            ...localFilters,
            dateFrom: e.target.value,
          })
        }
      />

      <label>Date To</label>
      <input
        type="date"
        value={localFilters.dateTo}
        onChange={(e) =>
          setLocalFilters({
            ...localFilters,
            dateTo: e.target.value,
          })
        }
      />

      <button onClick={applyFilters} className="apply-btn">Apply Filters</button>
    </div>
  );
}
