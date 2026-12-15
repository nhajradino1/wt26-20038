const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/resurs1", (req, res) => {
  const kasnjenje = Math.floor(Math.random() * 1500) + 200;
  setTimeout(() => {
    res.json({
      naziv: "Sala 101",
      vrijednost: Math.floor(Math.random() * 35)
    });
  }, kasnjenje);
});

app.get("/api/resurs2", (req, res) => {
  const kasnjenje = Math.floor(Math.random() * 1500) + 200;
  setTimeout(() => {
    res.json({
      naziv: "Projektori",
      vrijednost: Math.floor(Math.random() * 15)
    });
  }, kasnjenje);
});

app.listen(3000, () => {
  console.log("LV7 Z2 radi na http://localhost:3000");
});