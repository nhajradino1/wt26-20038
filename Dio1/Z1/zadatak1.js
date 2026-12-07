const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.urlencoded({ extended: true }));

app.get('/unos', function (req, res) {
    res.sendFile(path.join(__dirname, 'forma.html'));
});

app.post('/', function (req, res) {
    let tijelo = req.body;
    let novaLinija = tijelo.ime + ',' +
                     tijelo.prezime + ',' +
                     tijelo.adresa + ',' +
                     tijelo.broj_telefona;

    fs.appendFile('imenik.txt', novaLinija + '\r\n', function (err) {
        if (err) {
            res.status(500).send('Upis nije uspio.');
            return;
        }

        fs.readFile('imenik.txt', 'utf8', function (err, data) {
            if (err) {
                res.status(500).send('Greška pri čitanju imenika.');
                return;
            }

            let redovi = data.trim().split('\n');
            let htmlTabela = `
                <!DOCTYPE html>
                <html lang="bs">
                <head><meta charset="UTF-8"><title>Imenik</title></head>
                <body>
                    <h2>Lista svih zapisa iz imenika</h2>
                    <table border="1" cellpadding="8" cellspacing="0">
                        <tr>
                            <th>Ime</th>
                            <th>Prezime</th>
                            <th>Adresa</th>
                            <th>Broj telefona</th>
                        </tr>
            `;

            redovi.forEach(function (red) {
                if (red.trim() !== '') {
                    let kolone = red.trim().split(',');
                    htmlTabela += `
                        <tr>
                            <td>${kolone[0] || ''}</td>
                            <td>${kolone[1] || ''}</td>
                            <td>${kolone[2] || ''}</td>
                            <td>${kolone[3] || ''}</td>
                        </tr>
                    `;
                }
            });

            htmlTabela += `
                    </table>
                    <br>
                    <a href="/unos">Dodaj novi unos</a>
                </body>
                </html>
            `;

            res.send(htmlTabela);
        });
    });
});

app.listen(8080, () => {
    console.log('Zadatak 1 server pokrenut na http://localhost:8080/unos');
});