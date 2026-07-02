# Task Tracker

A full-stack task management app built with the MERN stack.

## Project Structure

```
QuickHyre_Assignment/
├── backend/      # Node.js + Express + MongoDB
└── frontend/     # React + Vite
```

## Setup

### Backend

```bash
cd backend
# Create .env and fill in your MongoDB Atlas URI
cp .env .env.local
npm run dev
```

### Frontend

```bash
cd frontend
npm run dev
```

## Environment Variables

### backend/.env
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/tasktracker?retryWrites=true&w=majority
```

### frontend/.env
```
VITE_API_URL=http://localhost:5000/api
```

> Replace `VITE_API_URL` with your Render backend URL before deploying the frontend.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks (supports ?status, ?priority, ?sortBy, ?order) |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Deployment

- **Backend** → [Render](https://render.com) (Web Service, root dir: `backend`)
- **Frontend** → [Render](https://render.com) (Static Site, root dir: `frontend`, build: `npm run build`, publish: `dist`)

After deploying backend, update `VITE_API_URL` in frontend `.env` to the Render backend URL and redeploy frontend.
