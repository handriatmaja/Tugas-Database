const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dbFile = process.env.SQLITE_FILE || path.join(__dirname, '..', 'data.sqlite');
const sqlPath = path.join(__dirname, '..', 'database.sql');

const sql = fs.readFileSync(sqlPath, 'utf8');
const statements = sql
  .split(/;\s*\n/)
  .map((s) => s.trim())
  .filter(Boolean);

const db = new sqlite3.Database(dbFile);

function runStatement(i = 0) {
  if (i >= statements.length) {
    console.log('Import OK');
    return db.close();
  }
  db.exec(statements[i], (err) => {
    if (err) {
      console.error('Error at statement', i + 1, err.message);
      process.exit(1);
    } else {
      runStatement(i + 1);
    }
  });
}

runStatement();
