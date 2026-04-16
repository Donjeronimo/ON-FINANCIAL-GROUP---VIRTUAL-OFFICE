const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.static('.'));

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Health check para Railway
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'ON Financial Group Office is running!' });
});

// Manejo de errores
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Page not found' });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🏢 ON Financial Group Office running on port ${PORT}`);
    console.log(`🌐 Access: http://localhost:${PORT}`);
});
