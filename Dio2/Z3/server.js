const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));

const katalog = [
  { id: 1, naziv: "Tastatura", kategorija: "Hardver" },
  { id: 2, naziv: "Miš", kategorija: "Hardver" },
  { id: 3, naziv: "Monitor", kategorija: "Hardver" },
  { id: 4, naziv: "Knjiga o JavaScriptu", kategorija: "Knjige" },
  { id: 5, naziv: "Knjiga o algoritmima", kategorija: "Knjige" },
  { id: 6, naziv: "USB Hub", kategorija: "Dodaci" },
  { id: 7, naziv: "Podloga za miš", kategorija: "Dodaci" },
  { id: 8, naziv: "Licenca za editor", kategorija: "Softver" }
];

app.get("/api/katalog", (req, res) => {
  const naziv = (req.query.naziv || "").toString().trim().toLowerCase();
  const kategorija = (req.query.kategorija || "Sve").toString().trim();

  const rezultat = katalog.filter(item => {
    const okNaziv = naziv === "" || item.naziv.toLowerCase().includes(naziv);
    const okKat =
      kategorija === "" ||
      kategorija.toLowerCase() === "sve" ||
      item.kategorija.toLowerCase() === kategorija.toLowerCase();
    return okNaziv && okKat;
  });

  res.json(rezultat);
});

app.listen(3000, () => {
  console.log("LV7 Z3 radi na http://localhost:3000");
});