const http = require('http');
const fs = require('fs');

http.createServer(function (req, res) {
    if (req.method !== 'GET') {
        res.writeHead(405, { 'Allow': 'GET', 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Dozvoljena je samo GET metoda.');
        return;
    }

    fs.readFile('imenik.txt', function (err, data) {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ greska: 'Greška prilikom čitanja datoteke imenik.txt.' }));
            return;
        }

        const sadrzaj = data.toString('utf-8').trim();
        const redovi = sadrzaj ? sadrzaj.split(/\r?\n/) : [];
        const rezultat = [];

        for (let i = 0; i < redovi.length; i++) {
            const red = redovi[i].trim();
            if (red === '') continue;

            const dijelovi = red.split(',');
            if (dijelovi.length >= 4) {
                rezultat.push({
                    ime: dijelovi[0].trim(),
                    prezime: dijelovi[1].trim(),
                    adresa: dijelovi[2].trim(),
                    broj_telefona: dijelovi[3].trim()
                });
            }
        }

        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(rezultat, null, 2));
    });
}).listen(8080, () => {
    console.log('Zadatak 1 server pokrenut na http://localhost:8080');
});