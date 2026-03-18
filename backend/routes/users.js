// ==============================================
// routes/users.js — User Registration & Lookup
// ==============================================

const express = require('express');
const router  = express.Router();
const { pool } = require('../db');

// ─────────────────────────────────────────────
// POST /api/users/register
// Register a new user or return existing user
// Body: { name, roll_number }
// ─────────────────────────────────────────────
router.post('/register', async (req, res) => {
  try {
    const { name, roll_number } = req.body;

    // Validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'Name must be at least 2 characters.' });
    }
    if (!roll_number || typeof roll_number !== 'string' || roll_number.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'Roll number is required.' });
    }

    const cleanName = name.trim();
    const cleanRoll = roll_number.trim().toUpperCase();

    // Check if user with same roll number already exists
    const [existing] = await pool.execute(
      'SELECT id, name, roll_number FROM users WHERE roll_number = ?',
      [cleanRoll]
    );

    let user;
    if (existing.length > 0) {
      // Return existing user (allow re-attempt)
      user = existing[0];
      // Update name in case it changed
      await pool.execute('UPDATE users SET name = ? WHERE id = ?', [cleanName, user.id]);
      user.name = cleanName;
    } else {
      // Insert new user
      const [result] = await pool.execute(
        'INSERT INTO users (name, roll_number) VALUES (?, ?)',
        [cleanName, cleanRoll]
      );
      user = { id: result.insertId, name: cleanName, roll_number: cleanRoll };
    }

    res.json({
      success: true,
      message: existing.length > 0 ? 'Welcome back!' : 'Registration successful!',
      user: {
        id:          user.id,
        name:        user.name,
        roll_number: user.roll_number
      }
    });

  } catch (err) {
    console.error('[POST /users/register]', err);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// ─────────────────────────────────────────────
// GET /api/users/:roll
// Lookup user by roll number
// ─────────────────────────────────────────────
router.get('/:roll', async (req, res) => {
  try {
    const roll = req.params.roll.trim().toUpperCase();
    const [rows] = await pool.execute(
      'SELECT id, name, roll_number, created_at FROM users WHERE roll_number = ?',
      [roll]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    res.json({ success: true, user: rows[0] });
  } catch (err) {
    console.error('[GET /users/:roll]', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
