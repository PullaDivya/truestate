const { loadData } = require('../utils/loadData');

let transactionsCache = null;

function ensureLoaded() {
  if (!transactionsCache) {
    transactionsCache = loadData();
  }
  return transactionsCache;
}

async function queryTransactions(params) {
  const all = ensureLoaded();

  // Search
  let filtered = all.filter(item => {
    if (!params.q) return true;
    const q = params.q.toLowerCase();
    const name = (item['Customer Name'] || '').toLowerCase();
    const phone = (item['Phone Number'] || '').toLowerCase();
    return name.includes(q) || phone.includes(q);
  });

  // Filters
  if (params.customerRegion.length) {
    filtered = filtered.filter(it =>
      params.customerRegion.includes((it['Customer Region'] || '').toString())
    );
  }

  if (params.gender.length) {
    filtered = filtered.filter(it =>
      params.gender.includes((it['Gender'] || '').toString())
    );
  }

  if (params.ageMin !== null || params.ageMax !== null) {
    filtered = filtered.filter(it => {
      const age = Number(it['Age'] || 0);
      if (params.ageMin !== null && age < params.ageMin) return false;
      if (params.ageMax !== null && age > params.ageMax) return false;
      return true;
    });
  }

  if (params.productCategory.length) {
    filtered = filtered.filter(it =>
      params.productCategory.includes((it['Product Category'] || '').toString())
    );
  }

  if (params.tags.length) {
    filtered = filtered.filter(it => {
      const tags = (it['Tags'] || '').toLowerCase();
      return params.tags.some(t => tags.includes(t.toLowerCase()));
    });
  }

  if (params.paymentMethod.length) {
    filtered = filtered.filter(it =>
      params.paymentMethod.includes((it['Payment Method'] || '').toString())
    );
  }

  if (params.dateFrom || params.dateTo) {
    filtered = filtered.filter(it => {
      const d = new Date(it['Date']);
      if (params.dateFrom && new Date(it['Date']) < new Date(params.dateFrom)) return false;
      if (params.dateTo && new Date(it['Date']) > new Date(params.dateTo)) return false;
      return true;
    });
  }

  // Sorting
  const sortKey = params.sortBy;
  const order = params.sortOrder === 'asc' ? 1 : -1;

  filtered.sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];

    const na = Number(av);
    const nb = Number(bv);

    if (!isNaN(na) && !isNaN(nb)) {
      return (na - nb) * order;
    }

    const da = new Date(av);
    const db = new Date(bv);

    if (!isNaN(da) && !isNaN(db)) {
      return (da - db) * order;
    }

    return ('' + av).localeCompare('' + bv) * order;
  });

  // Pagination
  const total = filtered.length;
  const page = Math.max(1, params.page);
  const pageSize = Math.max(1, params.pageSize);
  const start = (page - 1) * pageSize;

  return {
    total,
    page,
    pageSize,
    data: filtered.slice(start, start + pageSize)
  };
}

module.exports = { queryTransactions };
