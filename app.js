// Main Application File
const express = require('express');
const app = express();

// Configuration
const PORT = 3000;
const HOST = 'localhost';

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send('Welcome to AI Agent Testing App');
});

app.get('/api/status', (req, res) => {
    res.json({ status: 'running', version: '1.0.0' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
});

module.exports = app;
