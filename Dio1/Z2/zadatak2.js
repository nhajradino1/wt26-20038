const express = require('express');
const app = express();

const ponude = [
    { id: 1, naziv: 'Web dizajn paketa', cijena: 500 },
    { id: 2, naziv: 'SEO optimizacija', cijena: 300 },
    { id: 3, naziv: 'Održavanje servera', cijena: 150 },
    { id: 4, naziv: 'Izrada mobilne aplikacije', cijena: 1200 }
];

app.get('/ponude/izvjestaj', function (req, res) {
    const ukupanBroj = ponude.length;
    const ukupnaVrijednost = ponude.reduce((suma, p) => suma + p.cijena, 0);

    res.json({
        ukupan_broj_ponuda: ukupanBroj,
        ukupna_vrijednost: ukupnaVrijednost
    });
});

app.get('/ponude/:id', function (req, res) {
    const trazeniId = parseInt(req.params.id, 10);
    const ponuda = ponude.find(p => p.id === trazeniId);

    if (!ponuda) {
        return res.status(404).json({ greska: 'Ponuda nije pronađena.' });
    }

    res.json(ponuda);
});

app.listen(8081, () => {
    console.log('Zadatak 2 server pokrenut na http://localhost:8081');
});