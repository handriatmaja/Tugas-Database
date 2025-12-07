require('dotenv').config();
const sqlite3 = require('sqlite3').verbose();

const dbFile = process.env.SQLITE_FILE || './data.sqlite';
const db = new sqlite3.Database(dbFile, (err) => {
  if (err) console.error('Error connecting to SQLite:', err);
  else console.log('SQLite connected:', dbFile);
});

// Wrapper: db.run → jadi Promise
function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

// Wrapper: db.all → jadi Promise
function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

// Wrapper: db.get → Promise satu row
function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

module.exports = { db, run, all, get };
