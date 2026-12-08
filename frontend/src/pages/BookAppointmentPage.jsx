import React, { useState } from "react";
import {
  Stethoscope,
  CalendarDays,
  Clock3,
  Video,
  Building2,
  ArrowRight,
  CheckCircle2,
  ShieldCheck
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  doctors,
  timeSlots,
  localDate
} from "../services/previewData";
import toast from "react-hot-toast";

export default function BookAppointmentPage({
  appointments,
  setAppointments
}) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState(localDate());
  const [timeSlot, setTimeSlot] = useState("");
  const [visitType, setVisitType] = useState("in-person");
  const [booking, setBooking] = useState(false);

  const selectedDoctor = doctors.find(
    (doctor) => doctor._id === doctorId
  );

  const fee = selectedDoctor
    ? Math.round(
        selectedDoctor.consultationFee *
        (visitType === "video" ? 0.8 : 1)
      )
    : 0;

  async function handleBooking(e) {
    e.preventDefault();

    if (!selectedDoctor || !timeSlot || !date) {
      toast.error("Please complete all booking details");
      return;
    }

    if (!selectedDoctor.isAvailable) {
      toast.error("Doctor is currently unavailable");
      return;
    }

    if (date < localDate()) {
      toast.error("Please select a valid appointment date");
      return;
    }

    const clash = appointments.some(
      (appointment) =>
        appointment.doctorId === doctorId &&
        appointment.date === date &&
        appointment.timeSlot === timeSlot &&
        appointment.status !== "cancelled"
    );

    if (clash) {
      toast.error("This time slot is already booked");
      return;
    }

    setBooking(true);

    try {
      const appointment = {
        appointmentNo: "MS" + Date.now(),
        doctorId: doctorId,
        doctorName: selectedDoctor.name,
        date: date,
        timeSlot: timeSlot,
        visitType: visitType,
        fee: fee,
        status: "booked"
      };

      setAppointments((previous) => [
        appointment,
        ...previous
      ]);

      toast.success(
        "Appointment booked: " + appointment.appointmentNo
      );

      navigate("/my-appointments");
    } finally {
      setBooking(false);
    }
  }

  return (
    <main className="page-container">

      <section className="hero-banner">

        <div>
          <span className="eyebrow light">
            PERSONALIZED HEALTHCARE
          </span>

          <h1>Good to see you, {user?.name}.</h1>

          <p>
            Find the right specialist and book your next
            appointment in just a few steps.
          </p>
        </div>

        <div className="hero-decoration">
          <Stethoscope size={100} strokeWidth={1.2} />
        </div>

      </section>

      <div className="section-heading">
        <div>
          <span className="eyebrow">BOOK A VISIT</span>
          <h2>Schedule your appointment</h2>
          <p className="muted">
            Choose your doctor, preferred date and visit type.
          </p>
        </div>
      </div>

      <form className="booking-layout" onSubmit={handleBooking}>

        <div className="booking-main">

          <section className="panel">

            <div className="panel-heading">
              <span className="step-number">01</span>
              <div>
                <h3>Choose your specialist</h3>
                <p>Available healthcare professionals</p>
              </div>
            </div>

            <div className="doctor-grid">

              {doctors.map((doctor) => (
                <button
                  type="button"
                  key={doctor._id}
                  disabled={!doctor.isAvailable}
                  className={
                    "doctor-card " +
                    (doctorId === doctor._id ? "selected" : "")
                  }
                  onClick={() => setDoctorId(doctor._id)}
                >

                  <div className="doctor-avatar">
                    <Stethoscope size={30} />
                  </div>

                  <span
                    className={
                      doctor.isAvailable
                        ? "availability available"
                        : "availability unavailable"
                    }
                  >
                    {doctor.isAvailable ? "Available" : "Unavailable"}
                  </span>

                  <h3>{doctor.name}</h3>

                  <p>{doctor.specialization}</p>

                  <strong>₹{doctor.consultationFee}</strong>

                  {doctorId === doctor._id && (
                    <CheckCircle2 className="selected-check" size={20} />
                  )}

                </button>
              ))}

            </div>

          </section>

          <section className="panel">

            <div className="panel-heading">
              <span className="step-number">02</span>
              <div>
                <h3>Select date and time</h3>
                <p>Choose a convenient appointment slot</p>
              </div>
            </div>

            <label className="date-label">
              <span><CalendarDays size={17} /> Appointment date</span>

              <input
                type="date"
                min={localDate()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </label>

            <p className="field-label">
              <Clock3 size={17} /> Available time slots
            </p>

            <div className="slot-grid">

              {timeSlots.map((slot) => (
                <button
                  type="button"
                  key={slot}
                  className={
                    "slot-button " +
                    (timeSlot === slot ? "selected" : "")
                  }
                  onClick={() => setTimeSlot(slot)}
                >
                  {slot}
                </button>
              ))}

            </div>

          </section>

          <section className="panel">

            <div className="panel-heading">
              <span className="step-number">03</span>
              <div>
                <h3>Consultation type</h3>
                <p>Choose how you want to meet your doctor</p>
              </div>
            </div>

            <div className="visit-grid">

              <button
                type="button"
                className={
                  "visit-option " +
                  (visitType === "in-person" ? "selected" : "")
                }
                onClick={() => setVisitType("in-person")}
              >
                <Building2 size={26} />
                <div>
                  <strong>In-person visit</strong>
                  <small>Visit the clinic</small>
                </div>
              </button>

              <button
                type="button"
                className={
                  "visit-option " +
                  (visitType === "video" ? "selected" : "")
                }
                onClick={() => setVisitType("video")}
              >
                <Video size={26} />
                <div>
                  <strong>Video consultation</strong>
                  <small>Save 20% on your fee</small>
                </div>
              </button>

            </div>

          </section>

        </div>

        <aside className="summary-card">

          <span className="eyebrow">YOUR VISIT</span>

          <h2>Booking summary</h2>

          <div className="summary-icon">
            <CalendarDays size={35} />
          </div>

          <div className="summary-row">
            <span>Doctor</span>
            <strong>
              {selectedDoctor?.name || "Not selected"}
            </strong>
          </div>

          <div className="summary-row">
            <span>Date</span>
            <strong>
              {date ? date.split("-").reverse().join("/") : "Not selected"}
            </strong>
          </div>

          <div className="summary-row">
            <span>Time</span>
            <strong>{timeSlot || "Not selected"}</strong>
          </div>

          <div className="summary-row">
            <span>Visit type</span>
            <strong>{visitType}</strong>
          </div>

          {visitType === "video" && (
            <div className="discount-note">
              <CheckCircle2 size={18} />
              20% video consultation discount
            </div>
          )}

          <div className="fee-total">
            <span>Payable fee</span>
            <h2>₹{fee}</h2>
          </div>

          <button
            className="primary-button full-width"
            disabled={booking}
            type="submit"
          >
            {booking ? "Booking..." : "Confirm appointment"}
            <ArrowRight size={18} />
          </button>

          <p className="security-note">
            <ShieldCheck size={17} />
            Your appointment details are protected.
          </p>

        </aside>

      </form>

    </main>
  );
}