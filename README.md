# MERN Task Manager

A full-stack task management application built with MongoDB, Express, React, and Node.js, with real-time updates across connected clients powered by Socket.IO.

## Features

- **Task CRUD Operations:** Create, view, update, and delete tasks with a unique title, description, and status (`Pending`, `In Progress`, or `Completed`).
- **Real-Time Synchronization:** The backend pushes the latest task list over Socket.IO (`send-task`) when a client connects and whenever any task is created, edited, or deleted.
- **Modal Workflows:** Inspect full task details, edit task fields, and confirm deletions in modal dialogs directly from the task table.
- **Layered Backend Architecture:** Organized into `controller → service → repository → model` layers with Mongoose persistence and automatic server-side `uploadDate` timestamps.

## Tech Stack

- **Frontend:** React 19, Vite 8, Tailwind CSS v4, Axios, Socket.IO Client, React Icons
- **Backend:** Node.js (ES Modules), Express 5, Mongoose 9, Socket.IO 4, CORS, dotenv
- **Database:** MongoDB (Docker Compose configuration included)

## Project Structure

```text
MERN-TaskManager/
├── backend/
│   ├── controller/
│   │   └── taskController.js      # /api/tasks REST routes
│   ├── model/
│   │   └── task.js                # Mongoose task schema
│   ├── repository/
│   │   └── taskRepository.js      # Database queries & sorting
│   ├── service/
│   │   └── taskService.js         # Task business logic & Socket.IO broadcasts
│   ├── sockets/
│   │   └── socketHandler.js       # Socket.IO connection & initial task sync
│   ├── .env.example               # Backend environment variable template
│   ├── app.js                     # Express, HTTP server & Socket.IO entry point
│   └── config.js                  # Environment variable configuration
├── frontend/
│   ├── public/                    # Static assets & background image
│   ├── src/
│   │   ├── components/            # Navbar, Sidebar, TaskContent, Modal & CRUD modals
│   │   ├── App.jsx
│   │   ├── main.css               # Tailwind CSS v4 theme & component classes
│   │   └── socket.js              # Socket.IO client setup
│   ├── .env.example               # Frontend environment variable template
│   ├── config.js                  # Frontend API base URL config
│   └── vite.config.js             # Vite config (dev server on port 4443)
├── LICENSE
├── README.md
└── tm-compose.yaml                # Docker Compose setup for MongoDB (tm-tasks-db)
```

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **Docker & Docker Compose** (or a running MongoDB instance)

### 1. Clone the Repository

```bash
git clone https://github.com/BadrishVasu/TaskManager-MERN.git
cd TaskManager-MERN
```

### 2. Start MongoDB

`tm-compose.yaml` spins up a MongoDB container (`tm-tasks-db`) exposed on `localhost:4440` with a named Docker volume (`tm-tasks-data`):

```bash
docker compose -f tm-compose.yaml up -d
```

> **Optional:** To bind-mount a custom host directory instead of the named volume, create a `.env` file at the repository root with `TM_TASKS_DB_DATA=/path/to/data` before starting Compose.

### 3. Configure Environment Variables

Create `backend/.env` and `frontend/.env` from the provided templates:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

On Windows PowerShell:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Default values in the templates are preconfigured to work with `tm-compose.yaml` (`4440`), backend (`4444`), and frontend (`4443`).

### 4. Install Dependencies & Run

Start the backend (terminal 1):

```bash
cd backend
npm install
npm run dev
```

Start the frontend (terminal 2):

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:4443** in your browser.

### Available Scripts

| Directory | Script | Description |
| :--- | :--- | :--- |
| `backend` | `npm run dev` | Start backend with `nodemon` |
| `backend` | `npm start` | Start backend with `node` |
| `frontend` | `npm run dev` | Start Vite dev server on port `4443` |
| `frontend` | `npm run build` | Build production bundle |
| `frontend` | `npm run preview` | Preview production build locally |
| `frontend` | `npm run lint` | Run ESLint on frontend files |

## API & Real-Time Events

### REST Endpoints (`/api/tasks`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | Fetch all tasks sorted newest first (`{ count, data }`) |
| `GET` | `/api/tasks/:id` | Fetch a single task by ID |
| `POST` | `/api/tasks` | Create a new task (`title`, `description`, `status`) |
| `PUT` | `/api/tasks/:id` | Update a task's `title`, `description`, or `status` |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID |

### Socket.IO Events

- **`send-task` (Server → Client):** Emitted on initial socket connection and broadcast to all connected clients after every create, update, or delete operation with the sorted task list.

## License

This project is licensed under the [ISC License](LICENSE).