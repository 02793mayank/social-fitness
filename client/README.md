# Social Fitness — Client

Frontend web application for **Social Fitness**, built with React 19, Vite 8, React Router, and Axios.

> For full project setup, backend configuration, and API documentation, see the [root README](../README.md).

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **React Router DOM 7** (`react-router-dom`)
- **Axios** (`axios`) with JWT request interceptor (`src/api/axios.js`)
- **Lucide React** (`lucide-react`) for icons
- **Oxlint** (`oxlint`) for linting

## Environment Variables

Create `client/.env` pointing to the backend API:

```env
VITE_API_URL=http://localhost:5000/api
```

## Available Scripts

Run these commands from the `client/` directory:

```bash
npm install      # Install dependencies
npm run dev      # Start Vite development server
npm run build    # Build for production
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint
```

## Application Routes

Defined in `src/App.jsx`:

- `/` — Redirects to `/login`
- `/signup` — User registration (`src/pages/Signup.jsx`)
- `/login` — User login (`src/pages/Login.jsx`)
- `/exercises` — Exercise catalog (`src/pages/Exercises.jsx`)
- `/Dashboard` — Authenticated dashboard (`ProtectedRoute`)
- `/friends` — Search users and manage friend requests (`src/pages/Friends.jsx`, `ProtectedRoute`)
- `/workout-templates` — Create and view workout templates (`src/pages/WorkoutTemplates.jsx`, `ProtectedRoute`)
