const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.sqlite');

db.all('SELECT id, name, price, stock, category_id FROM products ORDER BY id LIMIT 100', [], (err, rows) => {
  if (err) {
    console.error('DB error', err.message);
    process.exit(1);
  }
  console.log('products count:', rows.length);
  console.table(rows);
  db.close();
});
