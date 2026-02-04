// Main Application File
const express = require('express');
const app = express();

// Configuration
const PORT = 3000;
const HOST = 'localhost';

// Middleware
app.use(express.json());

// Dashboard Routes
app.get('/', (req, res) => {
    res.send('Welcome to AI Agent Testing App - Dashboard Interface');
});

app.get('/api/dashboard', (req, res) => {
    res.json({
        widgets: ['analytics', 'reports', 'user-stats'],
        layout: 'grid',
        theme: 'dark'
    });
});

app.get('/api/status', (req, res) => {
    res.json({ status: 'running', version: '1.0.0', dashboard: 'enabled' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
});

module.exports = app;
