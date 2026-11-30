const http = require('http');
const fs = require('fs');
const url = require('url');

function kreirajXmlGresku(poruka) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<greska>
    <poruka>${poruka}</poruka>
</greska>`;
}

http.createServer(function (req, res) {
    const parsiraniUrl = url.parse(req.url, true);

    if (parsiraniUrl.pathname !== '/provjera') {
        res.writeHead(404, { 'Content-Type': 'application/xml; charset=utf-8' });
        res.end(kreirajXmlGresku('Ruta nije pronađena.'));
        return;
    }

    if (req.method !== 'POST') {
        res.writeHead(405, { 'Allow': 'POST', 'Content-Type': 'application/xml; charset=utf-8' });
        res.end(kreirajXmlGresku('Dozvoljena je samo POST metoda.'));
        return;
    }

    let tijeloZahtjeva = '';
    req.setEncoding('utf8');

    req.on('data', function (dio) {
        tijeloZahtjeva += dio;
    });

    req.on('end', function () {
        const parametri = new url.URLSearchParams(tijeloZahtjeva);
        const sifra = (parametri.get('sifra') || '').trim();
        const kolicinaRaw = (parametri.get('kolicina') || '').trim();

        // Provjera pozitivne cijele količine
        const kolicina = Number(kolicinaRaw);
        if (!sifra || !kolicinaRaw || !Number.isInteger(kolicina) || kolicina <= 0) {
            res.writeHead(400, { 'Content-Type': 'application/xml; charset=utf-8' });
            res.end(kreirajXmlGresku('Neispravan unos: sifra je obavezna, a kolicina mora biti pozitivan cijeli broj.'));
            return;
        }

        fs.readFile('katalog.csv', 'utf-8', function (err, data) {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'application/xml; charset=utf-8' });
                res.end(kreirajXmlGresku('Greška prilikom čitanja datoteke katalog.csv.'));
                return;
            }

            const redovi = data.trim().split(/\r?\n/);
            let pronadjeniArtikl = null;

            // Preskačemo zaglavlje (i = 1)
            for (let i = 1; i < redovi.length; i++) {
                const red = redovi[i].trim();
                if (!red) continue;

                const kolone = red.split(',');
                if (kolone[0].trim() === sifra) {
                    pronadjeniArtikl = {
                        sifra: kolone[0].trim(),
                        naziv: kolone[1].trim(),
                        dostupno: parseInt(kolone[2].trim(), 10)
                    };
                    break;
                }
            }

            if (!pronadjeniArtikl) {
                res.writeHead(404, { 'Content-Type': 'application/xml; charset=utf-8' });
                res.end(kreirajXmlGresku(`Artikl sa šifrom "${sifra}" nije pronađen u katalogu.`));
                return;
            }

            const dovoljnoNaStanju = pronadjeniArtikl.dostupno >= kolicina;
            const statusPoruka = dovoljnoNaStanju ? 'dovoljno' : 'nedovoljno';

            const xmlOdgovor = `<?xml version="1.0" encoding="UTF-8"?>
<provjera>
    <sifra>${pronadjeniArtikl.sifra}</sifra>
    <trazena_kolicina>${kolicina}</trazena_kolicina>
    <dostupna_kolicina>${pronadjeniArtikl.dostupno}</dostupna_kolicina>
    <moguce_izdati>${dovoljnoNaStanju}</moguce_izdati>
    <status>${statusPoruka}</status>
</provjera>`;

            res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
            res.end(xmlOdgovor);
        });
    });
}).listen(8080, () => {
    console.log('Zadatak 3 server pokrenut na http://localhost:8080/provjera');
});