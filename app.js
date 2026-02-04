// Main Application File - Performance Optimized
const express = require('express');
const compression = require('compression');
const app = express();

// Configuration
const PORT = 3000;
const HOST = 'localhost';

// Performance Middleware
app.use(compression()); // Compress all responses
app.use(express.json());

// Response caching
const cache = new Map();

// Routes
app.get('/', (req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send('Welcome to AI Agent Testing App - Performance Optimized');
});

app.get('/api/status', (req, res) => {
    const cacheKey = 'status';
    if (cache.has(cacheKey)) {
        return res.json(cache.get(cacheKey));
    }

    const response = {
        status: 'running',
        version: '1.0.0',
        performance: 'optimized',
        cached: false
    };
    cache.set(cacheKey, response);
    res.json(response);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
});

module.exports = app;
