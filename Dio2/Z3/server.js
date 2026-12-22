const express = require("express");
const mysql = require("mysql2/promise");

const app = express();

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "lv9_db"
});

app.get("/pregled", async (req, res) => {
  let rows;
  try {
    [rows] = await pool.query(
      "SELECT id, naziv, kategorija, kolicina FROM stavka"
    );
  } catch (err) {
    return res.status(500).json({
      greska: "Greška pri izvršavanju SQL upita nad tabelom stavka."
    });
  }

  if (rows.length === 0) {
    return res.status(200).json({
      poruka: "Tabela stavka je prazna — nema podataka za analizu.",
      kategorije: [],
      ukupnoStavki: 0,
      ukupnaKolicina: 0
    });
  }

  const mapa = new Map();
  let ukupnoStavki = 0;
  let ukupnaKolicina = 0;

  for (const r of rows) {
    const kat = r.kategorija;
    const kol = Number(r.kolicina) || 0;

    if (!mapa.has(kat)) {
      mapa.set(kat, { kategorija: kat, brojStavki: 0, zbirKolicina: 0 });
    }
    const stavkaKat = mapa.get(kat);
    stavkaKat.brojStavki += 1;
    stavkaKat.zbirKolicina += kol;

    ukupnoStavki += 1;
    ukupnaKolicina += kol;
  }

  return res.json({
    kategorije: Array.from(mapa.values()),
    ukupnoStavki,
    ukupnaKolicina
  });
});

app.listen(3003, () => console.log("Z3 radi na http://localhost:3003/pregled"));
