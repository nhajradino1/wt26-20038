const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();

const DOZVOLJENE_KATEGORIJE = [
  "Edukacija",
  "Sport i rekreacija",
  "Kultura i umjetnost",
  "Volontiranje",
  "Tehnologija"
];

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "tajni-kljuc-nacrt-aktivnosti-2026",
    resave: false,
    saveUninitialized: false
  })
);

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("nacrt", {
    kategorije: DOZVOLJENE_KATEGORIJE
  });
});

app.get("/nacrt", (req, res) => {
  if (!req.session.nacrt) {
    return res.status(200).json({
      postoji: false,
      nacrt: null,
      poruka: "Nema sačuvanih podataka o nacrtu u trenutnoj sesiji."
    });
  }

  return res.status(200).json({
    postoji: true,
    nacrt: req.session.nacrt,
    poruka: "Učitan sačuvani nacrt iz sesije."
  });
});

app.post("/nacrt", (req, res) => {
  const naslov = typeof req.body.naslov === "string" ? req.body.naslov.trim() : "";
  const opis = typeof req.body.opis === "string" ? req.body.opis.trim() : "";
  const kategorija =
    typeof req.body.kategorija === "string" ? req.body.kategorija.trim() : "";

  if (!naslov) {
    return res.status(400).json({
      uspjeh: false,
      poruka: "Greška: Naslov aktivnosti je obavezan."
    });
  }

  if (!DOZVOLJENE_KATEGORIJE.includes(kategorija)) {
    return res.status(400).json({
      uspjeh: false,
      poruka: "Greška: Odabrana kategorija aktivnosti nije ispravna."
    });
  }

  req.session.nacrt = { naslov, opis, kategorija };

  return res.status(200).json({
    uspjeh: true,
    nacrt: req.session.nacrt,
    poruka: "Nacrt prijedloga aktivnosti je uspješno sačuvan u sesiji."
  });
});

app.delete("/nacrt", (req, res) => {
  delete req.session.nacrt;

  return res.status(200).json({
    uspjeh: true,
    poruka: "Nacrt je obrisan iz trenutne korisničke sesije."
  });
});

app.listen(3000, () => {
  console.log("LV8 Z3 radi na http://localhost:3000");
});