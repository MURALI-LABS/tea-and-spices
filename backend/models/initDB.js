// Database initialization: creates the SQLite tables and seeds the
// demo admin account. Called once by server.js at startup.
const bcrypt = require("bcryptjs");
const db = require("../config/db");

function initDB() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        password TEXT,
        role TEXT DEFAULT 'user'
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS products(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        category TEXT,
        price REAL,
        image TEXT,
        description TEXT,
        stock INTEGER
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS orders(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        total REAL,
        status TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Seed the documented admin demo account (admin@leafy.com / admin123)
    // so the JWT login flow works out of the box. Idempotent via INSERT OR IGNORE.
    const adminPassword = bcrypt.hashSync("admin123", 10);
    db.run(
      `INSERT OR IGNORE INTO users(name,email,password,role)
       VALUES(?,?,?,?)`,
      ["Admin", "admin@leafy.com", adminPassword, "admin"]
    );

    console.log("✅ Tables Ready");
  });
}

module.exports = { initDB };
