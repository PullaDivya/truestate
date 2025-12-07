import axios from "axios";

const API_URL = "http://localhost:4000/api/transactions";

export async function fetchTransactions(params) {
  const q = new URLSearchParams();

  // Convert every param into querystring
  Object.entries(params).forEach(([key, value]) => {
    if (value === "" || value === null || value === undefined) return;

    if (Array.isArray(value)) {
      if (value.length > 0) {
        q.append(key, value.join(","));
      }
    } else {
      q.append(key, value);
    }
  });

  const url = `${API_URL}?${q.toString()}`;
  const response = await axios.get(url);
  return response.data;
}
