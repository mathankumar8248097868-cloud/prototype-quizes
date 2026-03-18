// ==============================================
// routes/attempts.js — Quiz Submission & Results
// ==============================================

const express = require('express');
const router  = express.Router();
const { pool } = require('../db');

// ─────────────────────────────────────────────
// POST /api/attempts/submit
// Save a completed quiz attempt + all answers
// Body: { user_id, answers: [{question_index, selected_option, correct_option, is_correct}] }
// ─────────────────────────────────────────────
router.post('/submit', async (req, res) => {
  const conn = await pool.getConnection();
  try {
    const { user_id, answers, time_taken } = req.body;

    // Validate user_id
    if (!user_id || typeof user_id !== 'number') {
      conn.release();
      return res.status(400).json({ success: false, message: 'Invalid user_id.' });
    }

    // Validate answers array
    if (!Array.isArray(answers) || answers.length === 0) {
      conn.release();
      return res.status(400).json({ success: false, message: 'Answers array is required.' });
    }

    // Verify user exists
    const [userRows] = await conn.execute('SELECT id FROM users WHERE id = ?', [user_id]);
    if (userRows.length === 0) {
      conn.release();
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    // Calculate score
    const total   = 25;
    const score   = answers.filter(a => a.is_correct === true || a.is_correct === 1).length;
    const pct     = parseFloat(((score / total) * 100).toFixed(2));
    const timeSec = typeof time_taken === 'number' ? time_taken : null;

    await conn.beginTransaction();

    // Insert attempt record
    const [attemptResult] = await conn.execute(
      `INSERT INTO quiz_attempts (user_id, score, total, percentage, time_taken)
       VALUES (?, ?, ?, ?, ?)`,
      [user_id, score, total, pct, timeSec]
    );
    const attemptId = attemptResult.insertId;

    // Bulk insert all 25 answers
    if (answers.length > 0) {
      const answerValues = answers.map(a => [
        attemptId,
        a.question_index,
        a.selected_option !== undefined ? a.selected_option : null,
        a.correct_option,
        a.is_correct ? 1 : 0
      ]);

      // Build bulk insert query
      const placeholders = answerValues.map(() => '(?,?,?,?,?)').join(',');
      const flat = answerValues.flat();
      await conn.execute(
        `INSERT INTO attempt_answers
           (attempt_id, question_index, selected_option, correct_option, is_correct)
         VALUES ${placeholders}`,
        flat
      );
    }

    await conn.commit();
    conn.release();

    // Fetch rank after insert
    const [rankRows] = await pool.execute(
      `SELECT rank_position FROM leaderboard WHERE attempt_id = ?`,
      [attemptId]
    );
    const rank = rankRows.length > 0 ? rankRows[0].rank_position : null;

    res.json({
      success:    true,
      message:    'Quiz submitted successfully!',
      attempt_id: attemptId,
      score,
      total,
      percentage: pct,
      rank
    });

  } catch (err) {
    await conn.rollback();
    conn.release();
    console.error('[POST /attempts/submit]', err);
    res.status(500).json({ success: false, message: 'Failed to save attempt.' });
  }
});

// ─────────────────────────────────────────────
// GET /api/attempts/result/:attempt_id
// Get full result details for one attempt
// ─────────────────────────────────────────────
router.get('/result/:attempt_id', async (req, res) => {
  try {
    const attemptId = parseInt(req.params.attempt_id);
    if (isNaN(attemptId)) {
      return res.status(400).json({ success: false, message: 'Invalid attempt ID.' });
    }

    // Fetch attempt + user info
    const [attemptRows] = await pool.execute(
      `SELECT qa.*, u.name, u.roll_number
       FROM quiz_attempts qa
       JOIN users u ON u.id = qa.user_id
       WHERE qa.id = ?`,
      [attemptId]
    );
    if (attemptRows.length === 0) {
      return res.status(404).json({ success: false, message: 'Attempt not found.' });
    }
    const attempt = attemptRows[0];

    // Fetch all answers for this attempt
    const [answers] = await pool.execute(
      `SELECT question_index, selected_option, correct_option, is_correct
       FROM attempt_answers WHERE attempt_id = ? ORDER BY question_index`,
      [attemptId]
    );

    // Fetch rank from leaderboard view
    const [rankRows] = await pool.execute(
      `SELECT rank_position FROM leaderboard WHERE attempt_id = ?`,
      [attemptId]
    );
    const rank = rankRows.length > 0 ? rankRows[0].rank_position : null;

    res.json({
      success: true,
      result: {
        attempt_id:  attempt.id,
        user_id:     attempt.user_id,
        name:        attempt.name,
        roll_number: attempt.roll_number,
        score:       attempt.score,
        total:       attempt.total,
        percentage:  parseFloat(attempt.percentage),
        time_taken:  attempt.time_taken,
        submitted_at:attempt.submitted_at,
        rank,
        answers
      }
    });

  } catch (err) {
    console.error('[GET /attempts/result/:id]', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ─────────────────────────────────────────────
// GET /api/attempts/user/:user_id
// Get attempt history for a user
// ─────────────────────────────────────────────
router.get('/user/:user_id', async (req, res) => {
  try {
    const userId = parseInt(req.params.user_id);
    if (isNaN(userId)) {
      return res.status(400).json({ success: false, message: 'Invalid user ID.' });
    }

    const [rows] = await pool.execute(
      `SELECT id, score, total, percentage, time_taken, submitted_at
       FROM quiz_attempts WHERE user_id = ? ORDER BY submitted_at DESC`,
      [userId]
    );

    res.json({ success: true, attempts: rows });

  } catch (err) {
    console.error('[GET /attempts/user/:id]', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
