// Main Application File
const express = require('express');
const app = express();

// Configuration
const PORT = 3000;
const HOST = 'localhost';

// Middleware
app.use(express.json());

// Authentication Middleware
const authenticateUser = (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }
    // Token validation logic here
    next();
};

// Routes
app.get('/', (req, res) => {
    res.send('Welcome to AI Agent Testing App - Authentication Enabled');
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    // Authentication logic
    res.json({ success: true, token: 'abc123xyz', user: username });
});

app.get('/api/status', authenticateUser, (req, res) => {
    res.json({ status: 'running', version: '1.0.0', auth: 'enabled' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
});

module.exports = app;
