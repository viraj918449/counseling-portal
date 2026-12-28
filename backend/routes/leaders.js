const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all leaders
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM leaders ORDER BY display_order ASC, id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new leader
router.post('/', async (req, res) => {
  const { name, role, image_url, display_order } = req.body;
  if (!name || !role) {
    return res.status(400).json({ error: 'name and role are required' });
  }
  try {
    const result = await pool.query(
      `INSERT INTO leaders (name, role, image_url, display_order)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, role, image_url || null, Number(display_order) || 0]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE leader
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM leaders WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Leader not found' });
    res.json({ success: true, id: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;