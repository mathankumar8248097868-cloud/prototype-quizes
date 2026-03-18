// ==============================================
// db.js — MySQL Connection Pool
// Uses mysql2/promise for async/await support
// ==============================================

require('dotenv').config();
const mysql = require('mysql2/promise');

// Create a connection pool (better than single connection)
const pool = mysql.createPool({
  host:               process.env.DB_HOST     || 'localhost',
  port:               parseInt(process.env.DB_PORT || '3306'),
  user:               process.env.DB_USER     || 'root',
  password:           process.env.DB_PASSWORD || '',
  database:           process.env.DB_NAME     || 'aptitudeiq',
  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0,
  charset:            'utf8mb4',
  // Automatically parse dates as JS Date objects
  dateStrings:        false,
  // Log queries in development
  debug:              false
});

// Test connection on startup
async function testConnection() {
  try {
    const conn = await pool.getConnection();
    console.log('✅ MySQL connected successfully');
    conn.release();
  } catch (err) {
    console.error('❌ MySQL connection failed:', err.message);
    console.error('   → Check your .env DB_* settings and ensure MySQL is running');
    process.exit(1);
  }
}

module.exports = { pool, testConnection };
