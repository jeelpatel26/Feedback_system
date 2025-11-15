const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

// middleware
app.use(cors());
app.use(bodyParser.json());

// database path
const DB_PATH = path.join(__dirname, 'feedback.db');

// open db
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) console.error("DB Error:", err);
  else console.log("Connected to SQLite DB");
});

// create table if not exists
db.serialize(() => {
  db.run(`
      CREATE TABLE IF NOT EXISTS feedbacks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT,
        message TEXT NOT NULL,
        rating INTEGER NOT NULL,
        createdAt TEXT NOT NULL
      );
  `);
});

// validation helper
function validateFeedback({ name, message, rating }) {
  if (!name || !message) return false;
  if (!(Number(rating) >= 1 && Number(rating) <= 5)) return false;
  return true;
}

// POST feedback
app.post('/api/feedback', (req, res) => {
  const { name, email = "", message, rating } = req.body;

  if (!validateFeedback({ name, message, rating })) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const createdAt = new Date().toISOString();
  const query = `
    INSERT INTO feedbacks (name, email, message, rating, createdAt)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(query, [name.trim(), email.trim(), message.trim(), rating, createdAt], function (err) {
    if (err) return res.status(500).json({ error: "DB error" });

    res.status(201).json({
      id: this.lastID,
      name,
      email,
      message,
      rating,
      createdAt
    });
  });
});

// GET all feedbacks
app.get('/api/feedback', (req, res) => {
  db.all("SELECT * FROM feedbacks ORDER BY createdAt DESC", (err, rows) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json(rows);
  });
});

// GET stats
app.get('/api/stats', (req, res) => {
  const stats = {};

  db.get("SELECT COUNT(*) AS total FROM feedbacks", (err, row1) => {
    if (err) return res.status(500).json({ error: "Error fetching stats" });
    stats.total = row1.total;

    db.get("SELECT AVG(rating) AS avgRating FROM feedbacks", (err, row2) => {
      stats.avgRating = row2.avgRating ? row2.avgRating.toFixed(2) : "0.00";

      db.get("SELECT COUNT(*) AS positive FROM feedbacks WHERE rating >= 4", (err, row3) => {
        stats.positive = row3.positive;

        db.get("SELECT COUNT(*) AS negative FROM feedbacks WHERE rating < 3", (err, row4) => {
          stats.negative = row4.negative;
          res.json(stats);
        });
      });
    });
  });
});

// server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running → http://localhost:${PORT}`));
