const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const app = express();
app.use(express.static(path.join(__dirname, "public")));

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "lv9_db"
});

app.get("/prijave", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, naziv FROM prijave ORDER BY id");
    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ greska: "Greška pri dohvatanju prijava." });
  }
});

app.get("/prijave/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ greska: "Neispravan ID prijave." });
  }

  try {
    const [rows] = await pool.query(
      "SELECT id, naziv FROM prijave WHERE id = ?",
      [id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ greska: "Prijava nije pronađena." });
    }
    return res.json(rows[0]);
  } catch (err) {
    return res.status(500).json({ greska: "Greška pri dohvatanju prijave." });
  }
});

app.listen(3002, () => console.log("Z2 radi na http://localhost:3002"));
