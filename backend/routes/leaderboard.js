// ==============================================
// routes/leaderboard.js — Leaderboard Endpoints
// ==============================================

const express = require('express');
const router  = express.Router();
const { pool } = require('../db');

// ─────────────────────────────────────────────
// GET /api/leaderboard
// Returns all entries sorted by score desc
// Query params: ?limit=50&roll=CS2024001
// ─────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const limit       = Math.min(parseInt(req.query.limit) || 100, 500);
    const currentRoll = req.query.roll ? req.query.roll.trim().toUpperCase() : null;

    // Fetch leaderboard from view
    const [rows] = await pool.execute(
      `SELECT
         rank_position,
         user_id,
         name,
         roll_number,
         attempt_id,
         score,
         total,
         percentage,
         submitted_at
       FROM leaderboard
       LIMIT ?`,
      [limit]
    );

    // Mark current user
    const entries = rows.map(r => ({
      ...r,
      percentage:   parseFloat(r.percentage),
      is_current:   currentRoll ? r.roll_number === currentRoll : false
    }));

    // Aggregate stats
    const total        = entries.length;
    const topScore     = total > 0 ? entries[0].score : 0;
    const avgScore     = total > 0
      ? parseFloat((entries.reduce((s, e) => s + e.score, 0) / total).toFixed(1))
      : 0;
    const avgPct       = total > 0
      ? Math.round(entries.reduce((s, e) => s + e.percentage, 0) / total)
      : 0;

    res.json({
      success:    true,
      stats:      { total, topScore, avgScore, avgPct },
      leaderboard: entries
    });

  } catch (err) {
    console.error('[GET /leaderboard]', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ─────────────────────────────────────────────
// GET /api/leaderboard/rank/:roll
// Get rank of a specific user by roll number
// ─────────────────────────────────────────────
router.get('/rank/:roll', async (req, res) => {
  try {
    const roll = req.params.roll.trim().toUpperCase();

    const [rows] = await pool.execute(
      `SELECT rank_position, name, roll_number, score, percentage
       FROM leaderboard WHERE roll_number = ?`,
      [roll]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'No attempt found for this roll number.' });
    }

    res.json({ success: true, entry: rows[0] });

  } catch (err) {
    console.error('[GET /leaderboard/rank/:roll]', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
