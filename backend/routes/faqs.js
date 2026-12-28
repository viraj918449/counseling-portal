const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all FAQs
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM faqs ORDER BY display_order ASC, id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new FAQ
router.post('/', async (req, res) => {
  const { question_en, answer_en, display_order } = req.body;
  if (!question_en || !answer_en) {
    return res.status(400).json({ error: 'question_en and answer_en are required' });
  }
  try {
    const result = await pool.query(
      `INSERT INTO faqs (question_en, answer_en, display_order)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [question_en, answer_en, Number(display_order) || 0]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE FAQ
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM faqs WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'FAQ not found' });
    res.json({ success: true, id: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;