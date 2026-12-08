import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  HeartPulse,
  CalendarPlus,
  CalendarDays,
  Stethoscope,
  LogOut,
  UserRound
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function NavBar() {
  const { user, token, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    toast.success("Signed out successfully");
    navigate("/");
  }

  function active(path) {
    return location.pathname === path
      ? "nav-link active"
      : "nav-link";
  }

  if (!token) return null;

  return (
    <header className="navbar">
      <div className="nav-inner">

        <Link
          to={role === "doctor" ? "/doctor" : "/book"}
          className="brand"
        >
          <div className="brand-icon">
            <HeartPulse size={24} />
          </div>

          <div>
            <strong>Medi<span>Slot.</span></strong>
            <small>CARE, SIMPLIFIED.</small>
          </div>
        </Link>

        <nav className="nav-links">

          {role !== "doctor" && (
            <>
              <Link to="/book" className={active("/book")}>
                <CalendarPlus size={18} />
                Book Appointment
              </Link>

              <Link
                to="/my-appointments"
                className={active("/my-appointments")}
              >
                <CalendarDays size={18} />
                My Appointments
              </Link>
            </>
          )}

          {role === "doctor" && (
            <Link to="/doctor" className={active("/doctor")}>
              <Stethoscope size={18} />
              Doctor Panel
            </Link>
          )}

        </nav>

        <div className="nav-profile">

          <div className="avatar">
            <UserRound size={20} />
          </div>

          <div className="profile-info">
            <strong>{user?.name}</strong>
            <small>{role}</small>
          </div>

          <button
            className="icon-button"
            title="Logout"
            aria-label="Logout"
            onClick={handleLogout}
          >
            <LogOut size={20} />
          </button>

        </div>

      </div>
    </header>
  );
}