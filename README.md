# 🪞 Mirrord

A personal daily reflection and productivity tracking app. Log your day, track habits, visualize your productivity — built to understand yourself better.

---

## ✨ Features

- **Daily Check-in** — Log your tasks every night, mark what you completed, reflect on what you skipped
- **Auto Productivity Score** — Automatically calculates your day's score based on task completion
- **GitHub-style Activity Grid** — Visual heatmap of all your logged days
- **Weekly Performance Chart** — Bar chart showing your productivity score over the last 7 days
- **Streak Counter** — Current streak, best streak, total days logged
- **Habit Pattern Checker** — Discover patterns like "8 out of 10 Wednesdays I skipped gym"

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose) |
| Charts | Chart.js |


---

## 📁 Project Structure
```
mirrord/
├── backend/
│   ├── models/
│   │   └── log.js         # MongoDB schema
│   └── routes/
│       ├── logs.js        # Log API routes
│       └── habits.js      # Habit pattern routes
├── frontend/
│   ├── index.html         # Daily check-in page
│   ├── dashboard.html     # Stats & charts page
│   ├── style.css          # All styles
│   ├── app.js             # Check-in page logic
│   └── dashboard.js       # Dashboard charts logic
├── server.js              # Express server entry point
└── package.json
```

---


## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/logs` | Save or update today's log |
| GET | `/api/logs` | Fetch all logs |
| GET | `/api/logs/:date` | Fetch log for specific date |
| PATCH | `/api/logs/:date/tasks/:taskId` | Update a task status |
| GET | `/api/logs/stats/weekly` | Last 7 days stats |
| GET | `/api/logs/stats/streak` | Streak data |
| GET | `/api/logs/stats/activity` | All time activity |
| GET | `/api/habits/pattern` | Habit pattern by day of week |

---

## 💡 Why I Built This

I struggled with planning my day and never knowing if I was actually being productive. Mirrord solves this by making me reflect every night — what did I plan, what did I actually do, and what patterns am I missing?

---

## 👩‍💻 Author

**Parkhi Jain** — Final year CSE student @ Bennett University
