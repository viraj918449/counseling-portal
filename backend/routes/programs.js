const express = require('express');
const router = express.Router();
const pool = require('../db');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '../uploads/images');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `program-${Date.now()}${ext}`);
  },
});

const upload = multer({ storage });

// GET all programs
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM programs ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add program (with image upload)
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { badge, title_en, subtitle_si } = req.body;
    const image_url = req.file ? `/uploads/images/${req.file.filename}` : null;

    const result = await pool.query(
      'INSERT INTO programs (badge, title_en, subtitle_si, image_url) VALUES ($1, $2, $3, $4) RETURNING *',
      [badge || '2026 Initiative', title_en, subtitle_si || null, image_url]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE program
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM programs WHERE id = $1', [req.params.id]);
    res.json({ message: 'Program deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;