import React from "react";
import {
  CalendarDays,
  Clock3,
  Video,
  Stethoscope,
  XCircle
} from "lucide-react";

const statusColors = {
  booked: "status-blue",
  "checked-in": "status-teal",
  "in-consultation": "status-orange",
  completed: "status-green",
  cancelled: "status-grey"
};

export default function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel
}) {
  const formattedDate = new Date(date).toLocaleDateString(
    "en-GB",
    { timeZone: "UTC" }
  );

  return (
    <article className="appointment-card">

      <div className="appointment-top">
        <span className="reference">
          #{appointmentNo}
        </span>

        <span className={"status-pill " + statusColors[status]}>
          {status.replaceAll("-", " ")}
        </span>
      </div>

      <div className="appointment-doctor">
        <div className="doctor-avatar">
          <Stethoscope size={27} />
        </div>

        <div>
          <h3>{doctorName}</h3>
          <p>Medical Consultation</p>
        </div>
      </div>

      <div className="appointment-details">

        <div>
          <CalendarDays size={18} />
          <span>{formattedDate}</span>
        </div>

        <div>
          <Clock3 size={18} />
          <span>{timeSlot}</span>
        </div>

        <div>
          {visitType === "video"
            ? <Video size={18} />
            : <Stethoscope size={18} />}

          <span>{visitType}</span>

          {visitType === "video" && (
            <span className="video-tag">VIDEO</span>
          )}
        </div>

      </div>

      <div className="appointment-bottom">

        <div>
          <small>Consultation fee</small>
          <h3>₹{fee}</h3>
        </div>

        {status === "booked" && (
          <button
            className="danger-button"
            onClick={() => onCancel(appointmentNo)}
          >
            <XCircle size={16} />
            Cancel
          </button>
        )}

      </div>

    </article>
  );
}