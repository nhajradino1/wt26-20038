const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PRAG_TRAJANJA = 60;

app.get('/', (req, res) => {
    res.send(`
        <form action="/procjena" method="POST">
            <label>Naziv aktivnosti: <input type="text" name="naziv" required></label><br><br>
            <label>Trajanje (min): <input type="text" name="trajanje" required></label><br><br>
            <button type="submit">Procijeni</button>
        </form>
    `);
});

app.post('/procjena', function (req, res) {
    const { naziv, trajanje } = req.body;

    if (!naziv || typeof naziv !== 'string' || naziv.trim() === '') {
        return res.status(400).json({ greska: 'Naziv aktivnosti je obavezan.' });
    }

    if (trajanje === undefined || trajanje === null || String(trajanje).trim() === '') {
        return res.status(400).json({ greska: 'Trajanje aktivnosti je obavezno.' });
    }

    const brojTrajanje = Number(trajanje);

    if (!Number.isFinite(brojTrajanje) || brojTrajanje <= 0) {
        return res.status(400).json({
            greska: 'Trajanje mora biti pozitivna i konačna numerička vrijednost.'
        });
    }

    const oznaka = brojTrajanje <= PRAG_TRAJANJA ? 'kratka' : 'duga';

    res.json({
        naziv: naziv.trim(),
        oznaka: oznaka
    });
});

app.listen(8082, () => {
    console.log('Zadatak 3 server pokrenut na http://localhost:8082');
});