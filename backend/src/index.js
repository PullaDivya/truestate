const express = require('express');
const cors = require('cors');
const { getTransactions } = require('./controllers/transactions');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/transactions', getTransactions);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
