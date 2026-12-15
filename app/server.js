
const express = require('express');
const { Pool } = require('pg');

const app = express();

const PORT = process.env.PORT || 3000;

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'mydatabase'
});

app.get('/', (req, res) => {
    res.send('Hello! SRE CI/CD Application is Running.');
});

app.get('/health', (req, res) => {
    res.json({
        status: 'UP',
        application: 'Node.js CI/CD App'
    });
});

app.get('/info', (req, res) => {
    res.json({
        message: 'Welcome to DevOps Assessment',
        hostname: require('os').hostname()
    });
});

app.get('/db', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT NOW() AS database_time'
        );

        res.json({
            status: 'Connected to PostgreSQL',
            database_time: result.rows[0].database_time
        });

    } catch (error) {
        res.status(500).json({
            status: 'Database connection failed',
            error: error.message
        });
    }
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Application running on port ${PORT}`);
    });
}

module.exports = app;

