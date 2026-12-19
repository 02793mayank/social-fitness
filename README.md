# Social Fitness

A full-stack social fitness web application built with React, Vite, Express, and MongoDB. Users can create accounts, connect with friends, browse an exercise library with demonstration videos, and build custom workout templates.

## Features

- **Authentication**: User registration and login using bcrypt password hashing and JWT bearer tokens (`7d` expiration).
- **Friends & Social Connections**: Search users by username, send friend requests, view incoming requests, accept or reject requests, and list accepted friends.
- **Exercise Library**: Browse and filter exercises by name, body part, equipment, and category with pagination and locally served exercise demonstration videos (`/exercise-videos`).
- **Workout Templates**: Create ordered workout templates with target sets, target reps, rest duration, and visibility (`private`, `friends`, `public`), and view saved templates.
- **Workout Rooms (Model Foundation)**: Includes a `WorkoutRoom` Mongoose schema (`server/src/models/WorkoutRoom.js`) and `socket.io` / `livekit-server-sdk` dependencies prepared for upcoming live group workout features.

## Tech Stack

### Frontend (`client/`)
- React 19
- Vite 8
- React Router DOM 7
- Axios
- Lucide React
- Oxlint

### Backend (`server/`)
- Node.js & Express 5
- MongoDB & Mongoose 9
- JSON Web Tokens (`jsonwebtoken`) & `bcryptjs`
- `helmet`, `cors`, `dotenv`
- Additional dependencies installed for upcoming features: `socket.io`, `livekit-server-sdk`, `express-rate-limit`, `zod`

## Project Structure

```text
social-fitness/
├── client/                         # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── api/                    # Axios client and API modules (auth, friend, exercise, template)
│   │   ├── components/             # ProtectedRoute wrapper
│   │   └── pages/                  # Login, Signup, Exercises, Friends, WorkoutTemplates
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                         # Express + MongoDB backend
│   ├── data/exercises/             # Exercise JSON metadata and MP4 demonstration videos
│   ├── src/
│   │   ├── config/                 # MongoDB connection setup
│   │   ├── controllers/            # Route handlers (auth, friend, exercise, template)
│   │   ├── middlewares/            # JWT auth middleware
│   │   ├── models/                 # Mongoose schemas (User, Friendship, Exercise, WorkoutTemplate, WorkoutRoom)
│   │   ├── routes/                 # Express routers
│   │   └── services/               # Exercise dataset importer (importExercises.js)
│   ├── package.json
│   └── server.js
└── .gitignore
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB instance (local or MongoDB Atlas)

### 1. Clone the repository

```bash
git clone https://github.com/02793mayank/social-fitness.git
cd social-fitness
```

### 2. Configure environment variables

Create `server/.env`:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Install dependencies and run locally

Start the backend server:

```bash
cd server
npm install
npm run dev
```

Start the frontend development server in a separate terminal:

```bash
cd client
npm install
npm run dev
```

The client runs on `http://localhost:5173` and the API server defaults to `http://localhost:5000`.

### 4. Importing the Exercise Dataset

Exercise JSON files and `.mp4` videos are stored under `server/data/exercises/`. The importer module at `server/src/services/importExercises.js` reads those files and upserts them into the MongoDB `Exercise` collection (you can invoke the exported `importExercises` function after connecting to MongoDB).

## API Overview

Base URL: `http://localhost:5000`

| Area | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :--- |
| Health | `GET /` | No | Returns API status message |
| Auth | `POST /api/auth/register` | No | Register a new user |
| Auth | `POST /api/auth/login` | No | Authenticate user and return JWT |
| Friends | `GET /api/friends/search?username=...` | Yes | Search users by username |
| Friends | `POST /api/friends/request/:userId` | Yes | Send a friend request |
| Friends | `GET /api/friends/requests` | Yes | Get incoming friend requests |
| Friends | `PATCH /api/friends/:id/respond` | Yes | Accept or reject a friend request |
| Friends | `GET /api/friends` | Yes | List accepted friends |
| Exercises | `GET /api/exercises` | No | List exercises (`search`, `bodyPart`, `equipment`, `category`, `page`, `limit`) |
| Exercises | `GET /api/exercises/:id` | No | Get a single exercise by ID |
| Templates | `POST /api/templates` | Yes | Create a workout template |
| Templates | `GET /api/templates/my` | Yes | Get current user's workout templates |
| Media | `GET /exercise-videos/<file>.mp4` | No | Static exercise demonstration videos |

## Client Routes

- `/` — Redirects to `/login`
- `/signup` — User registration page
- `/login` — User login page
- `/exercises` — Exercise library browser
- `/Dashboard` — Protected user dashboard
- `/friends` — Protected friends management page
- `/workout-templates` — Protected workout template builder and list
