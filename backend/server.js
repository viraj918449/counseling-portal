const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Ensure uploads folders exist automatically
const uploadsDir = path.join(__dirname, 'uploads');
const imagesDir = path.join(uploadsDir, 'images');
const docsDir = path.join(uploadsDir, 'documents');

[uploadsDir, imagesDir, docsDir].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images and PDFs statically
app.use('/uploads', express.static(uploadsDir));

// Health check route
app.get('/', (req, res) => {
  res.json({ status: 'OK', message: 'Counseling Division API is running' });
});

// Authentication Route (Admin Login)
app.use('/api/auth', require('./routes/auth'));

// Register API Routes
app.use('/api/news', require('./routes/news'));
app.use('/api/faqs', require('./routes/faqs'));
app.use('/api/programs', require('./routes/programs'));
app.use('/api/leaders', require('./routes/leaders'));
app.use('/api/documents', require('./routes/documents'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/videos', require('./routes/videos'));

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.originalUrl}` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

// Start Server & verify PostgreSQL connection
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  pool
    .query('SELECT 1')
    .then(() => console.log('PostgreSQL connected successfully'))
    .catch((err) => console.error('PostgreSQL connection error:', err.message));
});