
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const pool = require('./config/db');

const homeRoutes = require('./routes/homeRoutes');

const app = express();

app.use(cors());
app.use(express.json());

//home routes
app.use('/api/homes', homeRoutes);

// Test route
app.get('/', (req, res) => {
    res.send('Dwellora API is running!');
});

// Test database connection
app.get('/api/db-test', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT current_database()'
        );

        res.json({
            message: 'Database connected successfully!',
            database: result.rows[0].current_database
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Dwellora server running on port ${PORT}`);
});
