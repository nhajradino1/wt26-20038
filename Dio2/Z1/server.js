const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
app.use(express.json());

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "lv9_db",
  waitForConnections: true,
  connectionLimit: 10
});

app.get("/artikli/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ greska: "Neispravan identifikator artikla." });
  }

  try {
    const [rows] = await pool.query(
      "SELECT id, naziv, kolicina FROM artikli WHERE id = ?",
      [id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ greska: "Artikal ne postoji." });
    }
    return res.json(rows[0]);
  } catch (err) {
    return res.status(500).json({ greska: "Greška pri čitanju baze podataka." });
  }
});

app.post("/izdaj", async (req, res) => {
  const id = Number(req.body?.id);
  const kolicina = Number(req.body?.kolicina);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ greska: "Neispravan identifikator artikla." });
  }
  if (!Number.isInteger(kolicina) || kolicina <= 0) {
    return res.status(400).json({ greska: "Količina mora biti pozitivan cijeli broj." });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [rows] = await conn.query(
      "SELECT id, naziv, kolicina FROM artikli WHERE id = ? FOR UPDATE",
      [id]
    );
    if (rows.length === 0) {
      await conn.rollback();
      return res.status(404).json({ greska: "Artikal ne postoji." });
    }

    const [upd] = await conn.query(
      "UPDATE artikli SET kolicina = kolicina - ? WHERE id = ? AND kolicina >= ?",
      [kolicina, id, kolicina]
    );
    if (upd.affectedRows === 0) {
      await conn.rollback();
      return res.status(409).json({ greska: "Nedovoljno stanje na zalihama." });
    }

    const [poslije] = await conn.query(
      "SELECT id, naziv, kolicina FROM artikli WHERE id = ?",
      [id]
    );
    await conn.commit();

    return res.json({ poruka: "Uspješno izdano.", artikal: poslije[0] });
  } catch (err) {
    await conn.rollback();
    return res.status(500).json({ greska: "Greška pri ažuriranju zaliha." });
  } finally {
    conn.release();
  }
});

app.listen(3001, () => console.log("Z1 radi na http://localhost:3001"));
