// Main Application File - Security Enhanced
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { authenticateToken } = require('./middleware/auth');
const app = express();

// Security Configuration
const PORT = 3000;
const HOST = 'localhost';

// Security Middleware
app.use(helmet());
app.use(express.json({ limit: '10kb' })); // Limit payload size
app.use(rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
}));

// Routes
app.get('/', (req, res) => {
    res.send('Welcome to AI Agent Testing App - Secured with Helmet & Rate Limiting');
});

app.get('/api/status', authenticateToken, (req, res) => {
    res.json({
        status: 'running',
        version: '1.0.0',
        security: 'enabled',
        user: req.user
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
});

module.exports = app;
