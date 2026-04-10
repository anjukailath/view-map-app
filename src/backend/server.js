const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, "locations.db");
const db = new sqlite3.Database(dbPath);
db.serialize();

db.run(`
  CREATE TABLE IF NOT EXISTS locations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lat REAL,
    lng REAL,
    address TEXT
  )
`);

app.get("/locations", (req, res) => {
  db.all("SELECT * FROM locations ORDER BY id DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post("/locations", (req, res) => {
  const { lat, lng, address } = req.body || {};
  if (!lat || !lng || !address)
    return res.status(400).json({ error: "Missing fields" });

  db.run(
    "INSERT INTO locations (lat, lng, address) VALUES (?, ?, ?)",
    [lat, lng, address],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, lat, lng, address });
    }
  );
});

// Delete all locations
app.delete("/locations", (req, res) => {
  db.run("DELETE FROM locations", [], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Reset auto-increment ID
    db.run("DELETE FROM sqlite_sequence WHERE name='locations'");

    res.json({ message: "All locations cleared" });
  });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
