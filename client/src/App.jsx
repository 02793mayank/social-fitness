
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";

import Friends from "./pages/Friends";
import Exercises from "./pages/Exercises";
import WorkoutTemplates from "./pages/WorkoutTemplates";
function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };


  return <div>
    <h1>Welcome, {user?.name || "User"}!</h1>
    <h2>Social fitness Dashboard</h2>
    <p>Your fitness journey starts here.</p>
    <button onClick={handleLogout}>Logout</button>

  </div>
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/exercises" element={<Exercises />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/Dashboard" element={<Dashboard />} />
          <Route path="/friends" element={<Friends />} />
          <Route
            path="/workout-templates"
            element={<WorkoutTemplates />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
