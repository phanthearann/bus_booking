import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Booking from "./pages/booking/Booking";
import Buses from "./pages/admin/Buses";
import RoutesPage from "./pages/admin/RoutesPage";
import Schedules from "./pages/admin/Schedules";
import Dashboard from "./pages/admin/Dashboard";
import Staff from "./pages/admin/Staff";
import "./app.css";

const admin = [
  ["/dashboard", "Dashboard", Dashboard],
  ["/buses", "Buses", Buses],
  ["/routes", "Routes", RoutesPage],
  ["/schedules", "Schedules", Schedules],
  ["/staff", "Staff", Staff],
];

export default function App() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const logout = () => {
    localStorage.clear();
    location.href = "/login";
  };
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Booking</Link>
        {user?.role === "admin" &&
          admin.map(([to, text]) => (
            <Link key={to} to={to}>
              {text}
            </Link>
          ))}
        {user ? (
          <button onClick={logout}>Log out {user.name}</button>
        ) : (
          <a href="/login">Log in</a>
        )}
      </nav>
      <Routes>
        <Route path="/" element={<Booking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {admin.map(([to, , Page]) => (
          <Route key={to} path={to} element={<Page />} />
        ))}
      </Routes>
    </BrowserRouter>
  );
}
