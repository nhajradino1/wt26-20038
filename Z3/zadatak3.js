const express = require('express');
const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const app = express();
app.use(express.json());

const DOZVOLJENA_STANJA = ['dostupna', 'zauzeta', 'naServisu'];
const DOZVOLJENI_PRELAZI = {
    dostupna: ['zauzeta', 'naServisu'],
    zauzeta: ['dostupna', 'naServisu'],
    naServisu: ['dostupna']
};

const Oprema = sequelize.define('oprema', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    naziv: {
        type: DataTypes.STRING,
        allowNull: false
    },
    stanje: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            isIn: {
                args: [DOZVOLJENA_STANJA],
                msg: 'Stanje mora biti jedno od: dostupna, zauzeta, naServisu.'
            }
        }
    }
}, {
    tableName: 'oprema',
    timestamps: false
});

app.get('/oprema', async (req, res) => {
    try {
        const svaOprema = await Oprema.findAll();
        return res.json(svaOprema);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ poruka: 'Greška na serveru.' });
    }
});

app.put('/oprema/:id/stanje', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { novoStanje } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ poruka: 'Neispravan ID opreme.' });
        }

        if (!DOZVOLJENA_STANJA.includes(novoStanje)) {
            return res.status(400).json({
                poruka: `Neispravno stanje. Dozvoljene vrijednosti su: ${DOZVOLJENA_STANJA.join(', ')}.`
            });
        }

        const oprema = await Oprema.findByPk(id);
        if (!oprema) {
            return res.status(404).json({ poruka: 'Oprema nije pronađena.' });
        }

        const trenutnoStanje = oprema.stanje;
        const moguciPrelazi = DOZVOLJENI_PRELAZI[trenutnoStanje] || [];

        if (!moguciPrelazi.includes(novoStanje)) {
            return res.status(409).json({
                poruka: `Prelaz iz stanja '${trenutnoStanje}' u '${novoStanje}' nije dozvoljen.`,
                trenutnoStanje,
                trazenoStanje: novoStanje
            });
        }

        oprema.stanje = novoStanje;
        await oprema.save();

        return res.json({
            poruka: `Stanje opreme je uspješno promijenjeno iz '${trenutnoStanje}' u '${novoStanje}'.`,
            oprema
        });
    } catch (err) {
        if (err.name === 'SequelizeValidationError') {
            return res.status(400).json({ poruka: err.errors.map(e => e.message).join(' ') });
        }
        console.error(err);
        return res.status(500).json({ poruka: 'Greška na serveru.' });
    }
});

async function pokreni() {
    try {
        await sequelize.sync({ force: true });

        await Oprema.bulkCreate([
            { naziv: 'Projektor Epson', stanje: 'dostupna' },
            { naziv: 'Osciloskop Rigol', stanje: 'zauzeta' },
            { naziv: '3D printer Prusa', stanje: 'naServisu' }
        ]);

        app.listen(3003, () => {
            console.log('Zadatak 3 server radi na http://localhost:3003');
        });
    } catch (err) {
        console.error('Greška pri povezivanju s bazom:', err);
    }
}

pokreni();
