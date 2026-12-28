const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all programs
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM programs ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new program
router.post('/', async (req, res) => {
  const { badge, title_en, subtitle_si, image_url } = req.body;
  if (!title_en) {
    return res.status(400).json({ error: 'title_en is required' });
  }
  try {
    const result = await pool.query(
      `INSERT INTO programs (badge, title_en, subtitle_si, image_url)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [badge || '2026 Initiative', title_en, subtitle_si || null, image_url || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE program
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM programs WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Program not found' });
    res.json({ success: true, id: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;