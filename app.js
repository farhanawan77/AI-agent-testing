// Main Application File - API v2
const express = require('express');
const { formatResponse, handleError } = require('./utils/helpers');
const app = express();

// Configuration
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';
const API_VERSION = '2.0.0';

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API v2 Routes
app.get('/', (req, res) => {
    res.json(formatResponse({ message: 'AI Agent API v2.0' }, 'Welcome'));
});

app.get('/api/v2/status', (req, res) => {
    res.json(formatResponse({
        status: 'operational',
        version: API_VERSION,
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'development'
    }));
});

app.get('/api/v2/health', (req, res) => {
    res.json(formatResponse({
        healthy: true,
        database: 'connected',
        cache: 'active'
    }));
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
});

module.exports = app;
