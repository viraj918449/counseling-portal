const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();
const pool = require('../db');

const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, '_')}`),
});

const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15 MB max
});

// GET all documents
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM documents ORDER BY uploaded_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST upload PDF document
router.post('/', upload.single('file'), async (req, res) => {
  try {
    const { title } = req.body;
    const file = req.file;
    if (!file) return res.status(400).json({ error: 'PDF file is required' });

    const sizeMB = `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
    const filePath = `/uploads/${file.filename}`;

    const result = await pool.query(
      `INSERT INTO documents (title, file_name, file_path, file_size)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [title || file.originalname, file.originalname, filePath, sizeMB]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE document (DB row + local file)
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM documents WHERE id = $1 RETURNING file_path',
      [req.params.id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: 'Document not found' });

    const fullPath = path.join(__dirname, '..', result.rows[0].file_path);
    if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;