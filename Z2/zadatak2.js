const express = require('express');
const path = require('path');
const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const app = express();

const Prijava = sequelize.define('prijava', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    naziv: {
        type: DataTypes.STRING,
        allowNull: false
    },
    kontakt: {
        type: DataTypes.STRING,
        allowNull: false
    },
    internaNapomena: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'prijave',
    timestamps: false
});

app.get('/prijave', async (req, res) => {
    try {
        const prijave = await Prijava.findAll({
            attributes: ['id', 'naziv'],
            order: [['id', 'ASC']]
        });
        return res.json(prijave);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ poruka: 'Greška prilikom dohvaćanja prijava.' });
    }
});

app.get('/prijave/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ poruka: 'Neispravan ID prijave.' });
        }

        const prijava = await Prijava.findByPk(id, {
            attributes: ['id', 'naziv']
        });

        if (!prijava) {
            return res.status(404).json({ poruka: 'Prijava nije pronađena.' });
        }

        return res.json(prijava);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ poruka: 'Greška na serveru.' });
    }
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'prijave.html'));
});

async function pokreni() {
    try {
        await sequelize.sync({ force: true });

        await Prijava.bulkCreate([
            {
                naziv: 'Prijava za radionicu Node.js',
                kontakt: 'ana@example.com',
                internaNapomena: 'VIP gost, osigurati mjesto u prvom redu.'
            },
            {
                naziv: 'Prijava za hackathon tim Alfa',
                kontakt: 'marko@example.com',
                internaNapomena: 'Nije dostavio potpisani obrazac.'
            },
            {
                naziv: 'Prijava za predavanje o bazama',
                kontakt: 'sara@example.com',
                internaNapomena: 'Provjeriti status uplate.'
            }
        ]);

        app.listen(3002, () => {
            console.log('Zadatak 2 server radi na http://localhost:3002');
        });
    } catch (err) {
        console.error('Greška pri povezivanju s bazom:', err);
    }
}

pokreni();
