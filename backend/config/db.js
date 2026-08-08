const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(
  path.join(__dirname, "../database/leafy.db"),
  (err) => {
    if (err) {
      console.log("❌ Database Error");
      console.log(err.message);
    } else {
      console.log("✅ SQLite Connected");
    }
  }
);

module.exports = db;