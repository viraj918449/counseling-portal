const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded PDFs and images statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/news', require('./routes/news'));
app.use('/api/faqs', require('./routes/faqs'));
app.use('/api/programs', require('./routes/programs'));
app.use('/api/leaders', require('./routes/leaders'));
app.use('/api/documents', require('./routes/documents'));
app.use('/api/auth', require('./routes/auth'));

// Health Check
app.get('/', (req, res) => {
  res.json({ status: 'OK', message: 'Counseling Division API is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});