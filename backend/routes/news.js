const express = require('express');
const router = express.Router();
const pool = require('../db');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const imagesDir = path.join(__dirname, '../uploads/images');
const docsDir = path.join(__dirname, '../uploads/documents');

// Automatically create upload folders if they don't exist
[imagesDir, docsDir].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'word_doc') {
      cb(null, docsDir);
    } else {
      cb(null, imagesDir);
    }
  },
  filename: (req, file, cb) => {
    const prefix = file.fieldname === 'word_doc' ? 'news-doc' : 'news-img';
    cb(
      null,
      `${prefix}-${Date.now()}-${Math.round(Math.random() * 1e6)}${path.extname(file.originalname)}`
    );
  },
});

const upload = multer({ storage });

// GET all news
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM news ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new announcement (supports up to 5 images + 1 Word document)
router.post(
  '/',
  upload.fields([
    { name: 'images', maxCount: 5 },
    { name: 'word_doc', maxCount: 1 },
  ]),
  async (req, res) => {
    const { title_en, title_si, content_en, content_si } = req.body;

    if (!title_en || !content_en) {
      return res.status(400).json({ error: 'title_en and content_en are required' });
    }

    try {
      const imageFiles = req.files?.images || [];
      const wordFile = req.files?.word_doc?.[0] || null;

      const imageUrls = imageFiles.map((f) => `/uploads/images/${f.filename}`);
      const wordDocUrl = wordFile ? `/uploads/documents/${wordFile.filename}` : null;
      const wordDocName = wordFile ? wordFile.originalname : null;

      const result = await pool.query(
        `INSERT INTO news (title_en, title_si, content_en, content_si, images, word_doc_url, word_doc_name)
         VALUES ($1, $2, $3, $4, $5::jsonb, $6, $7)
         RETURNING *`,
        [
          title_en,
          title_si || null,
          content_en,
          content_si || null,
          JSON.stringify(imageUrls),
          wordDocUrl,
          wordDocName,
        ]
      );

      res.status(201).json(result.rows[0]);
    } catch (err) {
      console.error('News insert error:', err);
      res.status(500).json({ error: err.message });
    }
  }
);

// DELETE news item
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM news WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'News item not found' });
    res.json({ success: true, id: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;