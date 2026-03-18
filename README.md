# AptitudeIQ — Full-Stack Aptitude Quiz System
**Stack:** Node.js + Express + MySQL (backend) · HTML / CSS / JS (frontend)

---

## 📁 Project Structure

```
AptitudeIQ/
│
├── frontend/                   ← All HTML/CSS/JS (open in browser)
│   ├── index.html              ← Registration page
│   ├── quiz.html               ← Quiz (timer, anti-cheat, palette)
│   ├── result.html             ← Score, rank, answer review
│   ├── leaderboard.html        ← Live rankings from MySQL
│   ├── questions.js            ← 25 aptitude questions dataset
│   └── api.js                  ← Shared API client (fetch wrapper)
│
└── backend/                    ← Node.js REST API
    ├── server.js               ← Express app entry point
    ├── db.js                   ← MySQL connection pool (mysql2)
    ├── schema.sql              ← Run once to create DB + tables
    ├── package.json            ← Dependencies
    ├── .env                    ← Your DB credentials (edit this)
    └── routes/
        ├── users.js            ← POST /api/users/register
        ├── attempts.js         ← POST /api/attempts/submit
        └── leaderboard.js      ← GET  /api/leaderboard
```

---

## ⚙️ Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v18+ | https://nodejs.org |
| MySQL | 8.0+ | https://dev.mysql.com/downloads |
| npm | v9+ | (comes with Node.js) |

---

## 🚀 Setup (4 Steps)

### Step 1 — Create the MySQL Database

Open MySQL Workbench or run in terminal:

```bash
mysql -u root -p < backend/schema.sql
```

This creates the `aptitudeiq` database with these tables:
- `users` — stores name + roll number
- `quiz_attempts` — one row per submission (score, %, time)
- `attempt_answers` — all 25 answers per attempt
- `leaderboard` — a SQL VIEW with live rankings

---

### Step 2 — Configure Your Database Password

Edit `backend/.env`:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password_here   ← change this
DB_NAME=aptitudeiq
```

---

### Step 3 — Install & Start the Backend

```bash
cd backend
npm install
npm start
```

You should see:
```
✅ MySQL connected successfully
🚀  Server running at http://localhost:3000
```

---

### Step 4 — Open the App

Visit in your browser:
```
http://localhost:3000/index.html
```

The backend automatically serves the `frontend/` folder — no separate frontend server needed.

---

## 🔌 API Endpoints

| Method | Endpoint | What it does |
|--------|----------|-------------|
| `POST` | `/api/users/register` | Register user → returns `user.id` |
| `GET` | `/api/users/:roll` | Look up user by roll number |
| `POST` | `/api/attempts/submit` | Submit all 25 answers → saves to MySQL |
| `GET` | `/api/attempts/result/:id` | Fetch full result from MySQL |
| `GET` | `/api/attempts/user/:uid` | Attempt history for a user |
| `GET` | `/api/leaderboard` | All participants ranked by score |
| `GET` | `/api/leaderboard/rank/:roll` | Rank for one user |
| `GET` | `/api/health` | Server health check |

---

## 🗄️ Database Tables

```sql
users              quiz_attempts           attempt_answers
──────────         ─────────────────       ────────────────────
id (PK)            id (PK)                 id (PK)
name               user_id  → users.id     attempt_id → attempts.id
roll_number        score                   question_index  (0–24)
created_at         total                   selected_option (0–3 / NULL)
                   percentage              correct_option  (0–3)
                   time_taken              is_correct      (0/1)
                   submitted_at
```

---

## 🔐 How Data Flows

```
[index.html]  →  POST /api/users/register  →  MySQL: INSERT users
                 ← returns user.id
                 → stored in localStorage

[quiz.html]   →  localStorage: saves progress on every answer (resume on refresh)
               →  POST /api/attempts/submit  →  MySQL: INSERT attempt + 25 answers
                  ← returns attempt_id, score, rank
                  → stored in localStorage

[result.html] →  GET /api/attempts/result/:id  →  MySQL: SELECT attempt + answers
                 ← renders score, percentage, rank, full review

[leaderboard] →  GET /api/leaderboard  →  MySQL VIEW: ranked SELECT
                 ← renders podium + table
```

---

## 🛠️ Troubleshooting

| Problem | Fix |
|---------|-----|
| `Cannot reach server` | Make sure `npm start` is running in `backend/` |
| `MySQL connection failed` | Check `DB_PASSWORD` in `.env`; confirm MySQL is running |
| `CORS error` | Ensure `FRONTEND_URL` in `.env` matches your browser URL |
| Port 3000 busy | Change `PORT=3001` in `.env` and update `API_BASE` in `frontend/api.js` |
