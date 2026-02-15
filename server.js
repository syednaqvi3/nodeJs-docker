const express = require('express');
const path = require('path');

const app = express();
const PORT = 5000;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Basic API route
app.get('/api/message', (req, res) => {
    res.json({ message: "Hello from Node.js inside Docker 🚀" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

