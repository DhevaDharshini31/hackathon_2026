const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for parsing JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the root directory
app.use(express.static(path.join(__dirname)));

// Health check or status route
app.get('/api/status', (req, res) => {
    res.json({
        status: 'UP',
        message: 'Gamified Learning Platform API is running',
        timestamp: new Date().toISOString()
    });
});

// Fallback to index.html for SPA-like behavior (optional, if needed later)
// app.get('*', (req, res) => {
//     res.sendFile(path.join(__dirname, 'index.html'));
// });

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
