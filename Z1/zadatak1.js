const express = require('express');
const { DataTypes, Op } = require('sequelize');
const sequelize = require('./db');

const app = express();
app.use(express.json());

const Artikal = sequelize.define('artikal', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    naziv: {
        type: DataTypes.STRING,
        allowNull: false
    },
    kolicina: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: {
            min: {
                args: [0],
                msg: 'Količina ne može biti negativna.'
            }
        }
    }
}, {
    tableName: 'artikli',
    timestamps: false
});

app.get('/artikli/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ poruka: 'Neispravan identifikator artikla.' });
        }

        const artikal = await Artikal.findByPk(id);
        if (!artikal) {
            return res.status(404).json({ poruka: 'Artikal nije pronađen.' });
        }

        return res.json(artikal);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ poruka: 'Greška na serveru.' });
    }
});

app.post('/izdaj', async (req, res) => {
    try {
        const { id, kolicina } = req.body;

        const artikalId = Number(id);
        const trazenaKolicina = Number(kolicina);

        if (!Number.isInteger(artikalId) || artikalId <= 0) {
            return res.status(400).json({ poruka: 'Neispravan identifikator artikla.' });
        }

        if (!Number.isInteger(trazenaKolicina) || trazenaKolicina <= 0) {
            return res.status(400).json({ poruka: 'Količina mora biti pozitivan cijeli broj.' });
        }

        const postojeci = await Artikal.findByPk(artikalId);
        if (!postojeci) {
            return res.status(404).json({ poruka: 'Artikal sa traženim ID-om ne postoji.' });
        }

        const [brojAzuriranih] = await Artikal.update(
            { kolicina: sequelize.literal(`kolicina - ${trazenaKolicina}`) },
            {
                where: {
                    id: artikalId,
                    kolicina: { [Op.gte]: trazenaKolicina }
                }
            }
        );

        if (brojAzuriranih === 0) {
            return res.status(409).json({
                poruka: 'Nedovoljno stanje zaliha za traženi artikal.',
                trenutnaKolicina: postojeci.kolicina
            });
        }

        const azurirani = await Artikal.findByPk(artikalId);
        return res.json({
            poruka: 'Artikal je uspješno izdat.',
            artikal: azurirani
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ poruka: 'Greška prilikom izdavanja artikla.' });
    }
});

async function pokreni() {
    try {
        await sequelize.sync({ force: true });

        await Artikal.bulkCreate([
            { naziv: 'Tastatura', kolicina: 10 },
            { naziv: 'Miš', kolicina: 5 },
            { naziv: 'Monitor', kolicina: 2 },
            { naziv: 'Web kamera', kolicina: 0 }
        ]);

        app.listen(3001, () => {
            console.log('Zadatak 1 server radi na http://localhost:3001');
        });
    } catch (err) {
        console.error('Greška pri povezivanju s bazom:', err);
    }
}

pokreni();
