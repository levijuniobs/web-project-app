const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db/index');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(bodyParser.json());

db.connect()
    .then(() => {
        console.log('Connected to the PostgreSQL database');
    })
    .catch(err => {
        console.error('Database connection error:', err);
    });

app.get('/api/example', (req, res) => {
    res.json({ message: 'Hello from the backend!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});