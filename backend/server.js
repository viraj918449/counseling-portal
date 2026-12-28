const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const newsRoutes = require('./routes/news');
const faqsRoutes = require('./routes/faqs');
const programsRoutes = require('./routes/programs');
const leadersRoutes = require('./routes/leaders');
const documentsRoutes = require('./routes/documents');

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/', (req, res) => {
  res.json({ status: 'Counseling Division API is running' });
});

app.use('/api/news', newsRoutes);
app.use('/api/faqs', faqsRoutes);
app.use('/api/programs', programsRoutes);
app.use('/api/leaders', leadersRoutes);
app.use('/api/documents', documentsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});