-- ============================================
-- AptitudeIQ — MySQL Database Schema
-- Run this file once to set up the database
-- ============================================

-- Create and use database
CREATE DATABASE IF NOT EXISTS aptitudeiq
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE aptitudeiq;

-- ============================================
-- TABLE: users
-- Stores registered participants
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  roll_number VARCHAR(50)   NOT NULL UNIQUE,
  created_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_roll (roll_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- TABLE: quiz_attempts
-- Each row = one quiz submission by a user
-- ============================================
CREATE TABLE IF NOT EXISTS quiz_attempts (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  user_id      INT           NOT NULL,
  score        TINYINT       NOT NULL DEFAULT 0 COMMENT '0-25',
  total        TINYINT       NOT NULL DEFAULT 25,
  percentage   DECIMAL(5,2)  NOT NULL DEFAULT 0.00,
  time_taken   INT           NULL     COMMENT 'seconds taken (optional)',
  submitted_at DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id   (user_id),
  INDEX idx_score     (score DESC),
  INDEX idx_submitted (submitted_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- TABLE: attempt_answers
-- Individual question responses per attempt
-- ============================================
CREATE TABLE IF NOT EXISTS attempt_answers (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  attempt_id      INT      NOT NULL,
  question_index  TINYINT  NOT NULL COMMENT '0-based index in questions array',
  selected_option TINYINT  NULL     COMMENT '0-3, NULL = skipped',
  correct_option  TINYINT  NOT NULL COMMENT '0-3',
  is_correct      TINYINT(1) NOT NULL DEFAULT 0,
  FOREIGN KEY (attempt_id) REFERENCES quiz_attempts(id) ON DELETE CASCADE,
  INDEX idx_attempt_id (attempt_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- VIEW: leaderboard
-- Convenience view for ranking
-- ============================================
CREATE OR REPLACE VIEW leaderboard AS
  SELECT
    ROW_NUMBER() OVER (ORDER BY qa.score DESC, qa.submitted_at ASC) AS rank_position,
    u.id          AS user_id,
    u.name,
    u.roll_number,
    qa.id         AS attempt_id,
    qa.score,
    qa.total,
    qa.percentage,
    qa.submitted_at
  FROM quiz_attempts qa
  JOIN users u ON u.id = qa.user_id
  ORDER BY qa.score DESC, qa.submitted_at ASC;

-- ============================================
-- Optional: seed a few demo participants
-- ============================================
-- INSERT INTO users (name, roll_number) VALUES
--   ('Priya Sharma',   'CS2024001'),
--   ('Arjun Mehta',    'CS2024002'),
--   ('Divya Nair',     'CS2024003');
