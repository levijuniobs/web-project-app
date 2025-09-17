const { Pool } = require('pg');

const pool = new Pool({
    user: 'your_username',
    host: 'db',
    database: 'your_database',
    password: 'your_password',
    port: 5432,
});

const connectDB = async () => {
    try {
        await pool.connect();
        console.log('Connected to PostgreSQL database');
    } catch (err) {
        console.error('Database connection error', err.stack);
    }
};

module.exports = {
    connectDB,
    pool,
};