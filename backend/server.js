// ==============================================
// server.js — AptitudeIQ Express Server
// ==============================================

require('dotenv').config();

const express = require('express');
const cors    = require('cors');
const path    = require('path');
const { testConnection } = require('./db');

const app  = express();
const PORT = parseInt(process.env.PORT || '3000');

// ─────────────────────────────────────────────
// Middleware
// ─────────────────────────────────────────────

// CORS — allow requests from your frontend dev server
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:5500',
    'http://127.0.0.1:5500',
    'http://localhost:5500',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    // Add your production domain here when deploying
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// Parse JSON bodies (up to 2mb)
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve the frontend static files (html/css/js) from the parent folder
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ─────────────────────────────────────────────
// API Routes
// ─────────────────────────────────────────────
const usersRouter       = require('./routes/users');
const attemptsRouter    = require('./routes/attempts');
const leaderboardRouter = require('./routes/leaderboard');

app.use('/api/users',       usersRouter);
app.use('/api/attempts',    attemptsRouter);
app.use('/api/leaderboard', leaderboardRouter);

// ─────────────────────────────────────────────
// Health Check
// ─────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'AptitudeIQ API',
    timestamp: new Date().toISOString()
  });
});

// ─────────────────────────────────────────────
// SPA fallback — serve index.html for non-API routes
// ─────────────────────────────────────────────
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
  } else {
    res.status(404).json({ success: false, message: 'API endpoint not found.' });
  }
});

// ─────────────────────────────────────────────
// Global Error Handler
// ─────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('[Global Error]', err);
  res.status(500).json({ success: false, message: 'Internal server error.' });
});

// ─────────────────────────────────────────────
// Start Server
// ─────────────────────────────────────────────
async function start() {
  await testConnection();
  app.listen(PORT, () => {
    console.log('');
    console.log('  ╔══════════════════════════════════════╗');
    console.log('  ║       AptitudeIQ API Server          ║');
    console.log('  ╚══════════════════════════════════════╝');
    console.log(`  🚀  Server running at http://localhost:${PORT}`);
    console.log(`  📖  API base URL : http://localhost:${PORT}/api`);
    console.log(`  🌐  Frontend     : http://localhost:${PORT}/index.html`);
    console.log('');
  });
}

start();
