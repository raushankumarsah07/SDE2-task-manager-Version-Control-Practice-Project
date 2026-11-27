# 📝 MERN Task Manager — Version Control Practice Project

A simple full-stack **Task Manager** app built with the **MERN stack** (MongoDB, Express, React, Node.js).
The main goal of this project is to practice a real-world **Git & GitHub workflow**: meaningful commits, feature branches, merging, and documentation.

## 🚀 Features

- ➕ Add a new task
- 📋 View all tasks (newest first)
- ✅ Mark a task as completed / not completed
- 🗑️ Delete a task
- 🔢 Shows the number of remaining tasks _(built on a feature branch)_
- ⚠️ Input validation: empty task titles are rejected

## 🛠️ Tech Stack

| Layer    | Technology          |
| -------- | ------------------- |
| Frontend | React 19 + Vite     |
| Backend  | Node.js + Express 5 |
| Database | MongoDB + Mongoose  |
| Tools    | Git, GitHub, npm    |

## 📁 Project Structure

```
mern-task-manager/
├── client/              # React frontend (Vite)
│   ├── src/App.jsx      # Task UI: add, list, toggle, delete
│   └── vite.config.js   # Proxies /api requests to the backend
├── server/              # Express backend
│   ├── index.js         # Server setup & MongoDB connection
│   ├── models/Task.js   # Task schema (title, completed, timestamps)
│   ├── routes/tasks.js  # REST API routes
│   └── .env.example     # Sample environment variables
└── .gitignore           # Ignores node_modules, .env, build files
```

## ⚙️ How to Run Locally

**Prerequisites:** Node.js (v18+), MongoDB installed and running.

1. **Clone the repository**
   ```bash
   git clone https://github.com/raushankumarsah07/SDE2-task-manager-Version-Control-Practice-Project.git
   cd SDE2-task-manager-Version-Control-Practice-Project
   ```
2. **Start MongoDB**
   ```bash
   brew services start mongodb-community   # macOS
   ```
3. **Run the backend** (http://localhost:5001)
   ```bash
   cd server
   cp .env.example .env
   npm install
   npm run dev
   ```
4. **Run the frontend** (in a new terminal) and open http://localhost:5173
   ```bash
   cd client
   npm install
   npm run dev
   ```

## 🔌 API Endpoints

| Method | Endpoint         | Description               |
| ------ | ---------------- | ------------------------- |
| GET    | `/api/tasks`     | Get all tasks             |
| POST   | `/api/tasks`     | Create a task `{ title }` |
| PATCH  | `/api/tasks/:id` | Toggle task completion    |
| DELETE | `/api/tasks/:id` | Delete a task             |
| GET    | `/api/health`    | Server health check       |

## 🌿 Git Workflow Used

This project follows a clean version-control process:

1. **Initialized** the repository with `git init` and set `main` as the default branch.
2. **Meaningful commits:** each commit describes a single logical change (e.g. _"Add Express server with Task model and CRUD API"_).
3. **Feature branch:** the _remaining task counter_ was developed on `feature/task-counter`, then merged into `main` using `git merge --no-ff` to keep the merge visible in history.
4. **.gitignore** keeps `node_modules`, `.env` (secrets), and build output out of the repo.
5. **Pushed** to GitHub with `git push -u origin main`.

View the history with:

```bash
git log --oneline --graph --all
```

## 👤 Author

**Raushan Kumar Sah**
GitHub: [@raushankumarsah07](https://github.com/raushankumarsah07)
