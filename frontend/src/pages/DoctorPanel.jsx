import React from "react";
import {
  Stethoscope,
  Users,
  CalendarCheck,
  Activity,
  Clock3
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const nextStatus = {
  booked: "checked-in",
  "checked-in": "in-consultation",
  "in-consultation": "completed"
};

export default function DoctorPanel({
  appointments,
  setAppointments
}) {
  const { user } = useAuth();

  function updateStatus(appointmentNo, currentStatus) {
    const updatedStatus = nextStatus[currentStatus];

    if (!updatedStatus) return;

    setAppointments((previous) =>
      previous.map((appointment) =>
        appointment.appointmentNo === appointmentNo
          ? { ...appointment, status: updatedStatus }
          : appointment
      )
    );

    toast.success("Appointment status updated");
  }

  return (
    <main className="page-container">

      <section className="hero-banner">

        <div>
          <span className="eyebrow light">DOCTOR WORKSPACE</span>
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
            {appointments.filter((a) => a.status === "booked").length}
          </h2>
        </article>

        <article className="stat-card">
          <div className="stat-icon green">
            <CalendarCheck size={24} />
          </div>
          <span>Completed</span>
          <h2>
            {appointments.filter((a) => a.status === "completed").length}
          </h2>
        </article>

        <article className="stat-card">
          <div className="stat-icon teal">
            <Activity size={24} />
          </div>
          <span>In consultation</span>
          <h2>
            {
              appointments.filter(
                (a) => a.status === "in-consultation"
              ).length
            }
          </h2>
        </article>

      </div>

      <section className="panel">

        <div className="panel-heading">
          <div>
            <h3>Appointment management</h3>
            <p>Move appointments through the visit workflow.</p>
          </div>
        </div>

        <div className="table-wrapper">

          <table className="management-table">

            <thead>
              <tr>
                <th>Appointment</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {appointments.map((appointment) => (

                <tr key={appointment.appointmentNo}>

                  <td>{appointment.appointmentNo}</td>
                  <td>{appointment.doctorName}</td>
                  <td>{appointment.date}</td>
                  <td>{appointment.timeSlot}</td>
                  <td>{appointment.status}</td>

                  <td>

                    {nextStatus[appointment.status] ? (

                      <button
                        className="secondary-button"
                        onClick={() =>
                          updateStatus(
                            appointment.appointmentNo,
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
            <p>Appointments will appear here after booking.</p>
          </div>
        )}

      </section>

    </main>
  );
}