import React, { useState } from "react";
import { Link } from "react-router-dom";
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
import toast from "react-hot-toast";

export default function MyAppointmentsPage({
  appointments,
  setAppointments
}) {
  const [status, setStatus] = useState("All");
  const [type, setType] = useState("All");
  const [cancelNo, setCancelNo] = useState(null);

  const filteredAppointments = appointments.filter(
    (appointment) =>
      (status === "All" || appointment.status === status) &&
      (type === "All" || appointment.visitType === type)
  );

  function confirmCancel() {
    setAppointments((previous) =>
      previous.map((appointment) =>
        appointment.appointmentNo === cancelNo
          ? { ...appointment, status: "cancelled" }
          : appointment
      )
    );

    setCancelNo(null);
    toast.success("Appointment cancelled successfully");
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

  return (
    <main className="page-container">

      <div className="section-heading heading-with-action">

        <div>
          <span className="eyebrow">YOUR HEALTH JOURNEY</span>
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
            Book your next visit or change your selected filters.
          </p>

          <Link to="/book" className="primary-button">
            Book an appointment
          </Link>

        </div>

      ) : (

        <div className="appointments-grid">

          {filteredAppointments.map((appointment) => (

            <AppointmentCard
              key={appointment.appointmentNo}
              appointmentNo={appointment.appointmentNo}
              doctorName={appointment.doctorName}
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
          onClick={() => setCancelNo(null)}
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
                onClick={() => setCancelNo(null)}
              >
                Keep appointment
              </button>

              <button
                className="danger-solid"
                onClick={confirmCancel}
              >
                Confirm cancellation
              </button>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}