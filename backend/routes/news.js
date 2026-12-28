const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all news
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM news ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new announcement
router.post('/', async (req, res) => {
  const { title_en, title_si, title_ta, content_en, category } = req.body;
  if (!title_en || !content_en) {
    return res.status(400).json({ error: 'title_en and content_en are required' });
  }
  try {
    const result = await pool.query(
      `INSERT INTO news (title_en, title_si, title_ta, content_en, category)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [title_en, title_si || null, title_ta || null, content_en, category || 'Announcement']
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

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