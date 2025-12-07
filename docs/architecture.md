# Architecture Document

## Overview
This project implements a full-stack Retail Sales Management System with features such as search, multi-select filters, sorting, and pagination. The backend is responsible for all data processing, while the frontend provides a clean and responsive UI following the required layout structure.

---

## Backend Architecture

### Technology
- Node.js  
- Express  
- csv-parse  

### Structure
backend/  
 └─ src/  
     ├─ controllers/  
     │    └─ transactions.js  
     ├─ services/  
     │    └─ transactionsService.js  
     ├─ utils/  
     │    └─ loadData.js  
     └─ index.js  

### Key Components
- **index.js**  
  Initializes Express server, sets middleware, and exposes API route `/api/transactions`.

- **controllers/transactions.js**  
  Handles incoming requests, extracts query parameters, and passes them to the service layer.

- **services/transactionsService.js**  
  Core business logic for:
  - Search (name/phone)
  - Filters (multi-select + range)
  - Sorting
  - Pagination  
  This layer operates on an in-memory dataset loaded from CSV.

- **utils/loadData.js**  
  Loads and parses `sales.csv` using csv-parse.  
  Converts CSV rows into JSON objects and caches them in memory for fast repeated access.

### Data Flow
1. Client constructs query parameters (search, filters, sort, pagination).  
2. Request → `/api/transactions`.  
3. Controller forwards parameters to the Service.  
4. Service loads dataset → applies search → filters → sort → pagination.  
5. Returns `{ total, page, pageSize, data }`.  
6. Frontend displays the processed results.

---

## Frontend Architecture

### Technology
- React (Vite)  
- Axios  

### Structure
frontend/  
 └─ src/  
     ├─ components/  
     │    ├─ SearchBar.jsx  
     │    ├─ FilterPanel.jsx  
     │    ├─ SortingDropdown.jsx  
     │    ├─ TransactionTable.jsx  
     │    └─ Pagination.jsx  
     ├─ services/  
     │    └─ api.js  
     ├─ App.jsx  
     └─ main.jsx  

### Component Responsibilities
- **SearchBar**  
  Accepts user input and triggers new backend queries.

- **FilterPanel**  
  Handles all multi-select + range filters and updates parent state.

- **SortingDropdown**  
  Allows selecting field + order and triggers new API requests.

- **TransactionTable**  
  Renders paginated data from the backend.

- **Pagination**  
  Controls page navigation and syncs with backend.

- **api.js**  
  Builds query strings and sends requests to the backend.

### UI Flow
- User performs a search/filter/sort action.  
- React state updates in `App.jsx`.  
- A new API call is made through `api.js`.  
- New results are rendered in `TransactionTable`.  
- Pagination allows movement through pages while keeping the state intact.

---

## Combined System Diagram (Text Version)

Client (React)
 → Search / Filter / Sort / Page
 → API Request  
Backend (Express)
 → Controller  
 → Service (Search → Filter → Sort → Pagination)  
 → CSV Data Source  
Backend → JSON Response → Client UI

---

## Why This Architecture Works Well
- Clean separation of concerns.  
- Backend handles heavy data logic—frontend stays simple.  
- In-memory dataset gives fast lookups suitable for assignment size.  
- Easy to extend to database later if needed.  
- Matches assignment expectations precisely.

---
