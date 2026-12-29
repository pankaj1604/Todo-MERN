# To-Do List Full-Stack App (MERN)

This is a full-stack To-Do List application built with **React (Vite)** on the frontend and **Node.js, Express.js, and MongoDB** on the backend.

The backend follows a **Routes -> Controllers -> Services -> Models** structure, and the frontend connects to it using **Axios** for all CRUD operations, status updates, and search/filtering.

## Project Structure

```
todo-mern-app/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/taskController.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/Task.js
│   │   ├── routes/taskRoutes.js
│   │   ├── services/taskService.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── postman_collection.json
└── frontend/
    ├── src/
    │   ├── api/taskApi.js
    │   ├── assets/
    │   ├── components/
    │   │   ├── SearchFilterBar.jsx
    │   │   ├── TaskForm.jsx
    │   │   ├── TaskItem.jsx
    │   │   └── TaskList.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/tasks` | Get all tasks (supports `?search=` and `?completed=true/false`) |
| GET | `/api/tasks/:id` | Get a single task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task's title, description, or status |
| PATCH | `/api/tasks/:id` | Toggle/update a task's completed status |
| DELETE | `/api/tasks/:id` | Delete a task |

You can import `backend/postman_collection.json` into Postman to test all endpoints directly.

## Environment Variables

### Backend (`backend/.env`)
Create a `.env` file inside the `backend` folder using `backend/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo_app
CLIENT_URL=http://localhost:5173
```

If you are using MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

### Frontend (`frontend/.env`)
Create a `.env` file inside the `frontend` folder using `frontend/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api/tasks
```

## How to Run Locally

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
```
The server will run on `http://localhost:5000`.

### 2. Start the Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
The React app will run on `http://localhost:5173`.

## Deployment Notes (Render + Netlify)

- **Backend (Render):** Create a new Web Service pointing to the `backend` directory, set build command to `npm install`, start command to `npm start`, and add `MONGO_URI`, `PORT`, and `CLIENT_URL` (your Netlify URL) in Render's Environment Variables.
- **Frontend (Netlify):** Connect the repo with base directory `frontend`, build command `npm run build`, publish directory `frontend/dist`, and add `VITE_API_URL` pointing to your deployed Render backend URL (for example, `https://your-backend.onrender.com/api/tasks`).

## Challenges Faced During Integration & How They Were Addressed

1. **CORS Blocking Local Requests:** Because the Vite frontend (`localhost:5173`) and Express backend (`localhost:5000`) run on different ports, the browser blocked API calls initially. I configured the `cors` middleware in `server.js` using the `CLIENT_URL` environment variable so local and deployed origins work cleanly.
2. **Invalid MongoDB IDs Crashing Routes:** Passing a malformed ID to `/api/tasks/:id` caused Mongoose to throw a `CastError`. I added a centralized error-handling middleware (`errorHandler.js`) and `mongoose.Types.ObjectId.isValid()` checks so the API returns a clean `400` or `404` JSON error instead of crashing.
3. **Keeping React State in Sync with Search & Filters:** Updating or deleting a task while a search query or status filter was active could cause the UI to look out of sync. I handled this by updating local state directly from the API response and re-fetching when search/filter criteria change, along with clear loading and error banners if a request fails.
4. **Environment Variable Setup Between Local and Hosted Builds:** Hardcoding `localhost:5000` breaks once deployed to Netlify. Using `import.meta.env.VITE_API_URL` in `taskApi.js` with a local fallback made switching between development and production straightforward.
