import React, { useState, useEffect } from "react";

import { Link, useNavigate } from "react-router-dom";

import {
  CalendarDays,
  CalendarPlus,
  Clock3,
  CheckCircle2,
  XCircle,
  SlidersHorizontal
} from "lucide-react";

import AppointmentCard from "../components/AppointmentCard";
import { statuses } from "../services/previewData";
import { useAuth } from "../context/AuthContext";

import api from "../services/api";
import toast from "react-hot-toast";

export default function MyAppointmentsPage() {

  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [status, setStatus] = useState("All");
  const [type, setType] = useState("All");

  const [cancelNo, setCancelNo] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  async function loadAppointments() {

    setLoading(true);
    setError("");

    try {

      const response = await api.get("/appointments/my", {
        headers: {
          Authorization: "Bearer " + token
        }
      });

      setAppointments(response.data.appointments);

    } catch (error) {

      if (error.response?.status === 401) {
        logout();
        navigate("/");
        return;
      }

      setError(
        "Unable to load your appointments. Please try again."
      );

    } finally {

      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, [token]);

  const filteredAppointments = appointments.filter(
    (appointment) =>
      (status === "All" || appointment.status === status) &&
      (type === "All" || appointment.visitType === type)
  );

  async function confirmCancel() {

    const appointment = appointments.find(
      (item) => item.appointmentNo === cancelNo
    );

    if (!appointment) return;

    setCancelling(true);

    try {

      const response = await api.patch(
        "/appointments/" + appointment._id + "/cancel"
      );

      const updated = response.data.appointment;

      setAppointments((previous) =>
        previous.map((item) =>
          item._id === updated._id ? updated : item
        )
      );

      setCancelNo(null);

      toast.success("Appointment cancelled successfully");

    } catch (error) {

      if (error.response?.status === 401) {
        logout();
        navigate("/");
        return;
      }

      toast.error(
        error.response?.data?.message ||
        "Unable to cancel appointment"
      );

    } finally {

      setCancelling(false);
    }
  }

  const stats = [

    {
      label: "Total appointments",
      value: appointments.length,
      icon: CalendarDays,
      color: "teal"
    },

    {
      label: "Upcoming",
      value: appointments.filter(
        (a) => a.status === "booked"
      ).length,
      icon: Clock3,
      color: "blue"
    },

    {
      label: "Completed",
      value: appointments.filter(
        (a) => a.status === "completed"
      ).length,
      icon: CheckCircle2,
      color: "green"
    },

    {
      label: "Cancelled",
      value: appointments.filter(
        (a) => a.status === "cancelled"
      ).length,
      icon: XCircle,
      color: "red"
    }
  ];

  if (loading) {

    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading your appointments...</p>
      </div>
    );
  }

  if (error) {

    return (
      <main className="page-container">

        <div className="empty-state">

          <XCircle size={40} />

          <h2>{error}</h2>

          <button
            className="primary-button"
            onClick={loadAppointments}
          >
            Try again
          </button>

        </div>

      </main>
    );
  }

  return (
    <main className="page-container">

      <div className="section-heading heading-with-action">

        <div>

          <span className="eyebrow">
            YOUR HEALTH JOURNEY
          </span>

          <h1>My appointments</h1>

          <p className="muted">
            Manage and track all your medical appointments.
          </p>

        </div>

        <Link to="/book" className="primary-button">
          <CalendarPlus size={20} />
          New appointment
        </Link>

      </div>

      <div className="stats-grid">

        {stats.map((stat) => {

          const Icon = stat.icon;

          return (

            <article className="stat-card" key={stat.label}>

              <div className={"stat-icon " + stat.color}>
                <Icon size={23} />
              </div>

              <span>{stat.label}</span>

              <h2>{stat.value}</h2>

            </article>

          );

        })}

      </div>

      <section className="filter-bar">

        <div className="filter-title">

          <SlidersHorizontal size={20} />

          <strong>Filter appointments</strong>

        </div>

        <div className="filter-controls">

          <label>
            Status

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >

              <option value="All">All statuses</option>

              {statuses.map((value) => (

                <option key={value} value={value}>
                  {value.replaceAll("-", " ")}
                </option>

              ))}

            </select>

          </label>

          <label>
            Visit type

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >

              <option value="All">All types</option>
              <option value="in-person">In-person</option>
              <option value="video">Video</option>

            </select>

          </label>

          <button
            className="secondary-button"
            onClick={() => {
              setStatus("All");
              setType("All");
            }}
          >
            Reset filters
          </button>

        </div>

      </section>

      <p className="results-count">

        Showing {filteredAppointments.length} appointment(s)

      </p>

      {filteredAppointments.length === 0 ? (

        <div className="empty-state">

          <div className="summary-icon">
            <CalendarDays size={40} />
          </div>

          <h2>No appointments found</h2>

          <p>
            Book your next visit or change the selected filters.
          </p>

          <Link to="/book" className="primary-button">
            Book an appointment
          </Link>

        </div>

      ) : (

        <div className="appointments-grid">

          {filteredAppointments.map((appointment) => (

            <AppointmentCard
              key={appointment._id}
              appointmentNo={appointment.appointmentNo}
              doctorName={appointment.doctorId?.name || "Doctor"}
              date={appointment.date}
              timeSlot={appointment.timeSlot}
              visitType={appointment.visitType}
              status={appointment.status}
              fee={appointment.fee}
              onCancel={setCancelNo}
            />

          ))}

        </div>

      )}

      {cancelNo && (

        <div
          className="modal-overlay"
          onClick={() => {
            if (!cancelling) setCancelNo(null);
          }}
        >

          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="Cancel appointment"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="stat-icon red">
              <XCircle size={30} />
            </div>

            <h2>Cancel appointment?</h2>

            <p>
              Are you sure you want to cancel appointment
              {" #" + cancelNo}?
            </p>

            <div className="modal-actions">

              <button
                className="secondary-button"
                disabled={cancelling}
                onClick={() => setCancelNo(null)}
              >
                Keep appointment
              </button>

              <button
                className="danger-solid"
                disabled={cancelling}
                onClick={confirmCancel}
              >

                {cancelling
                  ? "Cancelling..."
                  : "Confirm cancellation"}

              </button>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}