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
    cb(null, `leader-${Date.now()}${ext}`);
  },
});

const upload = multer({ storage });

// GET all leaders
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM leaders ORDER BY display_order ASC, id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add leader (with image upload)
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, role, display_order } = req.body;
    const image_url = req.file ? `/uploads/images/${req.file.filename}` : null;

    const result = await pool.query(
      'INSERT INTO leaders (name, role, image_url, display_order) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, role, image_url, Number(display_order) || 0]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE leader
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM leaders WHERE id = $1', [req.params.id]);
    res.json({ message: 'Leader deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;