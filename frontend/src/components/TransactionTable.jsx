import React from "react";

export default function TransactionTable({ rows }) {
  if (!rows || rows.length === 0) {
    return <div className="no-results">No results found.</div>;
  }

  return (
    <table className="tx-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Customer</th>
          <th>Phone</th>
          <th>Product</th>
          <th>Category</th>
          <th>Quantity</th>
          <th>Final Amount</th>
          <th>Payment</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {rows.map((r, idx) => (
          <tr key={idx}>
            <td>{r["Date"]}</td>
            <td>{r["Customer Name"]}</td>
            <td>{r["Phone Number"]}</td>
            <td>{r["Product Name"]}</td>
            <td>{r["Product Category"]}</td>
            <td>{r["Quantity"]}</td>
            <td>{r["Final Amount"]}</td>
            <td>{r["Payment Method"]}</td>
            <td>{r["Order Status"]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
