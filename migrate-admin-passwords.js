// One-time script: converts plain-text admin passwords to bcrypt hashes.
// Run once:  node migrate-admin-passwords.js
// Safe to re-run: rows that are already hashed are skipped.
require('dotenv').config();
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: process.env.DB_PASSWORD || '',
  database: 'hostel_feedback',
});

const isBcrypt = (s) => /^\$2[aby]\$\d{2}\$.{53}$/.test(s);

db.connect((err) => {
  if (err) { console.error('DB connection failed:', err.message); process.exit(1); }

  // bcrypt hashes are 60 chars; make sure the column can hold them
  db.query('ALTER TABLE admins MODIFY password VARCHAR(255) NOT NULL', (err) => {
    if (err) { console.error('ALTER failed:', err.message); process.exit(1); }

    db.query('SELECT username, password FROM admins', (err, rows) => {
      if (err) { console.error(err.message); process.exit(1); }
      let pending = 0, done = 0;
      rows.forEach((r) => {
        if (isBcrypt(r.password)) return;
        pending++;
        const hash = bcrypt.hashSync(r.password, 10);
        db.query('UPDATE admins SET password = ? WHERE username = ?', [hash, r.username], (err) => {
          if (err) console.error('Failed for', r.username, err.message);
          else console.log('Hashed:', r.username);
          if (++done === pending) db.end();
        });
      });
      if (pending === 0) { console.log('Nothing to migrate.'); db.end(); }
    });
  });
});
