const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer(function (req, res) {
    const parsiraniUrl = url.parse(req.url, true);

    if (req.method !== 'GET' || parsiraniUrl.pathname !== '/sazetak') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Ruta nije pronađena. Koristite GET /sazetak');
        return;
    }

    const format = parsiraniUrl.query.format ? parsiraniUrl.query.format.toLowerCase() : 'json';

    if (format !== 'json' && format !== 'xml') {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`Nepodržan format: "${format}". Dozvoljeni formati su json i xml.`);
        return;
    }

    fs.readFile('podaci.csv', 'utf-8', function (err, data) {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Greška prilikom čitanja datoteke podaci.csv.');
            return;
        }

        const redovi = data.trim().split(/\r?\n/);
        let ukupnoZapisa = 0;
        let ukupnoSati = 0;
        let ukupnoJedinica = 0;

        for (let i = 1; i < redovi.length; i++) {
            const red = redovi[i].trim();
            if (!red) continue;

            const kolone = red.split(',');
            const sati = Number(kolone[1]);
            const jedinice = Number(kolone[2]);

            if (!isNaN(sati) && !isNaN(jedinice)) {
                ukupnoZapisa++;
                ukupnoSati += sati;
                ukupnoJedinica += jedinice;
            }
        }

        const prosjekSati = ukupnoZapisa > 0 ? Number((ukupnoSati / ukupnoZapisa).toFixed(2)) : 0;

        if (format === 'json') {
            const sazetakJson = {
                ukupno_zapisa: ukupnoZapisa,
                ukupno_sati: ukupnoSati,
                ukupno_zavrsenih_jedinica: ukupnoJedinica,
                prosjek_sati: prosjekSati
            };
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(sazetakJson, null, 2));
        } else {
            const sazetakXml = `<?xml version="1.0" encoding="UTF-8"?>
<sazetak>
    <ukupno_zapisa>${ukupnoZapisa}</ukupno_zapisa>
    <ukupno_sati>${ukupnoSati}</ukupno_sati>
    <ukupno_zavrsenih_jedinica>${ukupnoJedinica}</ukupno_zavrsenih_jedinica>
    <prosjek_sati>${prosjekSati}</prosjek_sati>
</sazetak>`;
            res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
            res.end(sazetakXml);
        }
    });
}).listen(8080, () => {
    console.log('Zadatak 2 server pokrenut na http://localhost:8080/sazetak');
});