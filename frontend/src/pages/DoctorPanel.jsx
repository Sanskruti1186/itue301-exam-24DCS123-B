import React, { useState, useEffect } from "react";

import {
  Stethoscope,
  Users,
  CalendarCheck,
  Activity,
  Clock3
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import api from "../services/api";
import toast from "react-hot-toast";

const nextStatus = {
  booked: "checked-in",
  "checked-in": "in-consultation",
  "in-consultation": "completed"
};

const statusColors = {
  booked: "status-blue",
  "checked-in": "status-teal",
  "in-consultation": "status-orange",
  completed: "status-green",
  cancelled: "status-grey"
};

export default function DoctorPanel() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function handleError(error) {

    if (error.response?.status === 401) {

      logout();
      navigate("/");

    } else {

      toast.error(
        error.response?.data?.message ||
        "Unable to complete the operation"
      );
    }
  }

  async function loadDashboard() {

    setLoading(true);
    setError("");

    try {

      const [appointmentResponse, doctorResponse] =
        await Promise.all([
          api.get("/appointments"),
          api.get("/doctors")
        ]);

      setAppointments(
        appointmentResponse.data.appointments
      );

      setDoctors(
        doctorResponse.data.doctors
      );

    } catch (error) {

      handleError(error);
      setError("Unable to load doctor dashboard");

    } finally {

      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  async function updateStatus(id, currentStatus) {

    const status = nextStatus[currentStatus];

    if (!status) return;

    setBusy(true);

    try {

      const response = await api.patch(
        "/appointments/" + id + "/status",
        { status }
      );

      const updated = response.data.appointment;

      setAppointments((previous) =>
        previous.map((appointment) =>
          appointment._id === id
            ? { ...appointment, status: updated.status }
            : appointment
        )
      );

      toast.success("Appointment status updated");

    } catch (error) {

      handleError(error);

    } finally {

      setBusy(false);
    }
  }

  async function toggleAvailability(doctor) {

    setBusy(true);

    try {

      const response = await api.patch(
        "/doctors/" + doctor._id,
        {
          isAvailable: !doctor.isAvailable
        }
      );

      const updated = response.data.doctor;

      setDoctors((previous) =>
        previous.map((item) =>
          item._id === updated._id ? updated : item
        )
      );

      toast.success("Doctor availability updated");

    } catch (error) {

      handleError(error);

    } finally {

      setBusy(false);
    }
  }

  if (loading) {

    return (

      <div className="loading-screen">

        <div className="spinner"></div>

        <p>Loading doctor dashboard...</p>

      </div>

    );
  }

  if (error) {

    return (

      <main className="page-container">

        <div className="empty-state">

          <h2>{error}</h2>

          <button
            className="primary-button"
            onClick={loadDashboard}
          >
            Try again
          </button>

        </div>

      </main>

    );
  }

  return (
    <main className="page-container">

      <section className="hero-banner">

        <div>

          <span className="eyebrow light">
            DOCTOR WORKSPACE
          </span>

          <h1>Welcome, {user?.name}.</h1>

          <p>
            Manage patient visits and monitor appointment progress.
          </p>

        </div>

        <div className="hero-decoration">

          <Stethoscope size={100} strokeWidth={1.2} />

        </div>

      </section>

      <div className="section-heading">

        <span className="eyebrow">CLINIC OVERVIEW</span>

        <h2>Doctor dashboard</h2>

      </div>

      <div className="stats-grid">

        <article className="stat-card">

          <div className="stat-icon teal">
            <Users size={24} />
          </div>

          <span>Total appointments</span>

          <h2>{appointments.length}</h2>

        </article>

        <article className="stat-card">

          <div className="stat-icon blue">
            <Clock3 size={24} />
          </div>

          <span>Booked</span>

          <h2>
            {appointments.filter(
              (a) => a.status === "booked"
            ).length}
          </h2>

        </article>

        <article className="stat-card">

          <div className="stat-icon green">
            <CalendarCheck size={24} />
          </div>

          <span>Completed</span>

          <h2>
            {appointments.filter(
              (a) => a.status === "completed"
            ).length}
          </h2>

        </article>

        <article className="stat-card">

          <div className="stat-icon teal">
            <Activity size={24} />
          </div>

          <span>In consultation</span>

          <h2>
            {appointments.filter(
              (a) => a.status === "in-consultation"
            ).length}
          </h2>

        </article>

      </div>

      <section className="panel">

        <div className="panel-heading">

          <div>

            <h3>Appointment management</h3>

            <p>Move patients through the visit workflow.</p>

          </div>

        </div>

        <div className="table-wrapper">

          <table className="management-table">

            <thead>

              <tr>

                <th>Appointment</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {appointments.map((appointment) => (

                <tr key={appointment._id}>

                  <td>{appointment.appointmentNo}</td>

                  <td>
                    {appointment.patientId?.name || "Patient"}
                  </td>

                  <td>
                    {appointment.doctorId?.name || "Doctor"}
                  </td>

                  <td>

                    {new Date(appointment.date)
                      .toLocaleDateString(
                        "en-GB",
                        { timeZone: "UTC" }
                      )}

                  </td>

                  <td>{appointment.timeSlot}</td>

                  <td>

                    <span
                      className={
                        "status-pill " +
                        statusColors[appointment.status]
                      }
                    >

                      {appointment.status}

                    </span>

                  </td>

                  <td>

                    {nextStatus[appointment.status] ? (

                      <button
                        className="secondary-button"
                        disabled={busy}
                        onClick={() =>
                          updateStatus(
                            appointment._id,
                            appointment.status
                          )
                        }
                      >

                        {nextStatus[appointment.status]}

                      </button>

                    ) : "No action required"}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {appointments.length === 0 && (

          <div className="empty-state">

            <CalendarCheck size={40} />

            <h3>No patient visits yet</h3>

            <p>Appointments will appear after booking.</p>

          </div>

        )}

      </section>

      <div className="section-heading">

        <span className="eyebrow">
          CLINIC MANAGEMENT
        </span>

        <h2>Doctor availability</h2>

        <p className="muted">
          Manage which specialists can accept appointments.
        </p>

      </div>

      <div className="doctor-grid">

        {doctors.map((doctor) => (

          <article className="panel" key={doctor._id}>

            <div className="doctor-avatar">
              <Stethoscope size={28} />
            </div>

            <h3 style={{ marginTop: "15px" }}>
              {doctor.name}
            </h3>

            <p className="muted">
              {doctor.specialization}
            </p>

            <span
              className={
                doctor.isAvailable
                  ? "availability available"
                  : "availability unavailable"
              }
            >

              {doctor.isAvailable
                ? "Available"
                : "Unavailable"}

            </span>

            <button
              className="secondary-button full-width"
              style={{ marginTop: "15px" }}
              disabled={busy}
              onClick={() => toggleAvailability(doctor)}
            >

              {doctor.isAvailable
                ? "Set unavailable"
                : "Set available"}

            </button>

          </article>

        ))}

      </div>

    </main>
  );
}