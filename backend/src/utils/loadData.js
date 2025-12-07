const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

function loadData() {
  const filePath = path.join(__dirname, '..', '..', 'data', 'sales.csv');

  if (!fs.existsSync(filePath)) {
    console.error("❌ CSV file not found at:", filePath);
    return [];
  }

  const fileContent = fs.readFileSync(filePath, 'utf8');

  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true
  });

  return records;
}

module.exports = { loadData };
