import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Kanban from "./pages/Kanban"; 
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      {/* Dashboard */}
      <Route
        path="/"
        element={token ? <Dashboard /> : <Navigate to="/login" />}
      />

      {/* Kanban Page */}
      <Route
        path="/kanban"
        element={token ? <Kanban /> : <Navigate to="/login" />}
      />

      {/* Login */}
      <Route
        path="/login"
        element={!token ? <Login /> : <Navigate to="/" />}
      />

      {/* Register */}
      <Route
        path="/register"
        element={!token ? <Register /> : <Navigate to="/" />}
      />
    </Routes>
  );
}

export default App;