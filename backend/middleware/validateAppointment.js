const mongoose = require("mongoose");

const allowedSlots = [
  "09:00", "09:30",
  "10:00", "10:30",
  "11:00", "11:30",
  "12:00", "12:30"
];

function validateAppointment(req, res, next) {
  const {
    doctorId,
    date,
    timeSlot,
    visitType
  } = req.body;

  function invalid(message) {
    return res.status(400).json({
      success: false,
      message
    });
  }

  if (
    typeof doctorId !== "string" ||
    !mongoose.isValidObjectId(doctorId)
  ) {
    return invalid("Invalid doctor ID");
  }

  if (
    typeof date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date)
  ) {
    return invalid("Invalid appointment date");
  }

  const selectedDate = new Date(date + "T00:00:00.000Z");

  if (
    Number.isNaN(selectedDate.getTime()) ||
    selectedDate.toISOString().slice(0, 10) !== date
  ) {
    return invalid("Invalid appointment date");
  }

  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());

  if (date < today) {
    return invalid("Appointment date cannot be in the past");
  }

  if (!allowedSlots.includes(timeSlot)) {
    return invalid("Invalid time slot");
  }

  if (!["in-person", "video"].includes(visitType)) {
    return invalid("Invalid visit type");
  }

  req.body.date = selectedDate;

  next();
}

module.exports = validateAppointment;