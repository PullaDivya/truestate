import React, { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import FilterPanel from "./components/FilterPanel";
import SortingDropdown from "./components/SortingDropdown";
import TransactionTable from "./components/TransactionTable";
import Pagination from "./components/Pagination";
import { fetchTransactions } from "./services/api";
import "./styles.css";

export default function App() {
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState({
    customerRegion: [],
    gender: [],
    ageMin: "",
    ageMax: "",
    productCategory: [],
    tags: [],
    paymentMethod: [],
    dateFrom: "",
    dateTo: "",
  });

  const [sort, setSort] = useState({
    sortBy: "Date",
    sortOrder: "desc",
  });

  const [page, setPage] = useState(1);
  const [data, setData] = useState({
    total: 0,
    page: 1,
    pageSize: 10,
    data: [],
  });

  const pageSize = 10;

  async function loadData() {
    const params = {
      q,
      ...filters,
      sortBy: sort.sortBy,
      sortOrder: sort.sortOrder,
      page,
      pageSize,
    };

    const result = await fetchTransactions(params);
    setData(result);
  }

  useEffect(() => {
    loadData();
  }, [q, filters, sort, page]);

  return (
    <div className="container">
      <h1>Retail Sales Dashboard</h1>

      <SearchBar q={q} setQ={(value) => { setQ(value); setPage(1); }} />

      <div className="layout">
        <FilterPanel filters={filters} setFilters={(f) => { setFilters(f); setPage(1); }} />

        <div className="content">
          <SortingDropdown sort={sort} setSort={(s) => { setSort(s); setPage(1); }} />
          <TransactionTable rows={data.data} />
          <Pagination
            page={data.page}
            total={data.total}
            pageSize={data.pageSize}
            onPage={(p) => setPage(p)}
          />
        </div>
      </div>
    </div>
  );
}
