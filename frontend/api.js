// ==============================================
// api.js — Frontend API Client
// All pages import this to talk to the backend
// ==============================================

const API_BASE = 'http://localhost:3000/api';

const API = {

  // ─── Users ───────────────────────────────

  /**
   * Register or re-login a user
   * @param {string} name
   * @param {string} roll_number
   * @returns {Promise<{success, user}>}
   */
  async register(name, roll_number) {
    const res = await fetch(`${API_BASE}/users/register`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ name, roll_number })
    });
    return res.json();
  },

  // ─── Attempts ────────────────────────────

  /**
   * Submit a completed quiz
   * @param {number} user_id
   * @param {Array}  answers  [{question_index, selected_option, correct_option, is_correct}]
   * @param {number} [time_taken]  seconds
   * @returns {Promise<{success, attempt_id, score, total, percentage, rank}>}
   */
  async submitQuiz(user_id, answers, time_taken) {
    const res = await fetch(`${API_BASE}/attempts/submit`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ user_id, answers, time_taken })
    });
    return res.json();
  },

  /**
   * Get full result for an attempt
   * @param {number} attempt_id
   */
  async getResult(attempt_id) {
    const res = await fetch(`${API_BASE}/attempts/result/${attempt_id}`);
    return res.json();
  },

  /**
   * Get attempt history for a user
   */
  async getUserAttempts(user_id) {
    const res = await fetch(`${API_BASE}/attempts/user/${user_id}`);
    return res.json();
  },

  // ─── Leaderboard ─────────────────────────

  /**
   * Get full leaderboard
   * @param {string} [roll]   current user's roll (to mark "you")
   */
  async getLeaderboard(roll) {
    const params = roll ? `?roll=${encodeURIComponent(roll)}` : '';
    const res = await fetch(`${API_BASE}/leaderboard${params}`);
    return res.json();
  },

  /**
   * Get rank for a specific roll number
   */
  async getRank(roll) {
    const res = await fetch(`${API_BASE}/leaderboard/rank/${encodeURIComponent(roll)}`);
    return res.json();
  }
};

// Make globally available
window.API = API;
