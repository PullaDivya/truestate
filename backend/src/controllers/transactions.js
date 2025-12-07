const { queryTransactions } = require('../services/transactionsService');

async function getTransactions(req, res) {
  try {
    const params = {
      q: req.query.q || '',
      customerRegion: req.query.customerRegion ? req.query.customerRegion.split(',') : [],
      gender: req.query.gender ? req.query.gender.split(',') : [],
      ageMin: req.query.ageMin ? Number(req.query.ageMin) : null,
      ageMax: req.query.ageMax ? Number(req.query.ageMax) : null,
      productCategory: req.query.productCategory ? req.query.productCategory.split(',') : [],
      tags: req.query.tags ? req.query.tags.split(',') : [],
      paymentMethod: req.query.paymentMethod ? req.query.paymentMethod.split(',') : [],
      dateFrom: req.query.dateFrom || null,
      dateTo: req.query.dateTo || null,
      sortBy: req.query.sortBy || 'Date',
      sortOrder: req.query.sortOrder || 'desc',
      page: parseInt(req.query.page || '1', 10),
      pageSize: parseInt(req.query.pageSize || '10', 10),
    };

    const result = await queryTransactions(params);
    res.json(result);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports = { getTransactions };
