const express = require('express');
const router = express.Router();
const pool = require('../db');

// Helper: Extract YouTube ID from full URL or plain ID
function extractYouTubeId(input) {
  if (!input) return '';
  const trimmed = input.trim();
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : trimmed;
}

// GET all videos
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM videos ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new video
router.post('/', async (req, res) => {
  try {
    const { category, title, youtube_url } = req.body;
    const youtube_id = extractYouTubeId(youtube_url);
    if (!title || !youtube_id) {
      return res.status(400).json({ error: 'Title and YouTube link/ID are required' });
    }
    const thumbnail_url = `https://img.youtube.com/vi/${youtube_id}/hqdefault.jpg`;
    const result = await pool.query(
      'INSERT INTO videos (category, title, youtube_id, thumbnail_url) VALUES ($1, $2, $3, $4) RETURNING *',
      [category || 'Media', title, youtube_id, thumbnail_url]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE video
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM videos WHERE id = $1', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;