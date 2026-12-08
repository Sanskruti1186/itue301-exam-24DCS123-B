const express = require("express");
const crypto = require("crypto");

const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");

const validateAppointment = require(
  "../middleware/validateAppointment"
);

const appointmentEvents = require(
  "../events/appointmentEvents"
);

const router = express.Router();


// BOOK APPOINTMENT

router.post(
  "/",
  authGuard,
  authorize("patient"),
  validateAppointment,

  async (req, res, next) => {

    try {
      const {
        doctorId,
        date,
        timeSlot,
        visitType
      } = req.body;

      const doctor = await Doctor.findById(doctorId);

      if (!doctor || !doctor.isAvailable) {
        return res.status(400).json({
          success: false,
          message: "Doctor does not exist or is unavailable"
        });
      }

      const existingAppointment =
        await Appointment.findOne({
          doctorId,
          date,
          timeSlot,
          status: {
            $ne: "cancelled"
          }
        });

      if (existingAppointment) {
        return res.status(409).json({
          success: false,
          message: "This time slot is already booked"
        });
      }

      const fee = Math.round(
        doctor.consultationFee *
        (visitType === "video" ? 0.8 : 1)
      );

      const appointmentNo =
        "MS" +
        Date.now() +
        crypto.randomBytes(3).toString("hex").toUpperCase();

      const appointment = await Appointment.create({
        appointmentNo,
        patientId: req.user.id,
        doctorId,
        date,
        timeSlot,
        visitType,
        fee,
        status: "booked"
      });

      await appointment.populate(
        "doctorId",
        "name specialization"
      );

      appointmentEvents.emit(
        "appointment-booked",
        {
          appointmentNo,
          doctorName: doctor.name,
          date,
          timeSlot
        }
      );

      res.status(201).json({
        success: true,
        message: "Appointment booked successfully",
        appointmentNo,
        appointment
      });

    } catch (error) {
      next(error);
    }
  }
);


// GET PATIENT APPOINTMENTS

router.get(
  "/my",
  authGuard,
  authorize("patient"),

  async (req, res, next) => {

    try {
      const appointments = await Appointment.find({
        patientId: req.user.id
      })
        .sort({ date: -1 })
        .populate(
          "doctorId",
          "name specialization"
        );

      res.status(200).json({
        success: true,
        appointments
      });

    } catch (error) {
      next(error);
    }
  }
);


// GET ALL APPOINTMENTS FOR DOCTOR PANEL

router.get(
  "/",
  authGuard,
  authorize("doctor"),

  async (req, res, next) => {

    try {
      const appointments = await Appointment.find()
        .sort({ date: -1 })
        .populate(
          "doctorId",
          "name specialization"
        )
        .populate(
          "patientId",
          "name"
        );

      res.status(200).json({
        success: true,
        appointments
      });

    } catch (error) {
      next(error);
    }
  }
);


// CANCEL APPOINTMENT

router.patch(
  "/:id/cancel",
  authGuard,

  async (req, res, next) => {

    try {
      const appointment = await Appointment.findById(
        req.params.id
      );

      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: "Appointment not found"
        });
      }

      if (
        appointment.patientId.toString() !== req.user.id
      ) {
        return res.status(403).json({
          success: false,
          message: "You cannot cancel another patient's appointment"
        });
      }

      if (appointment.status !== "booked") {
        return res.status(400).json({
          success: false,
          message: "Only booked appointments can be cancelled"
        });
      }

      const updated = await Appointment.findOneAndUpdate(
        {
          _id: appointment._id,
          status: "booked"
        },
        {
          $set: { status: "cancelled" }
        },
        {
          new: true,
          runValidators: true
        }
      ).populate(
        "doctorId",
        "name specialization"
      );

      if (!updated) {
        return res.status(400).json({
          success: false,
          message: "Appointment status has changed"
        });
      }

      res.status(200).json({
        success: true,
        message: "Appointment cancelled successfully",
        appointment: updated
      });

    } catch (error) {
      next(error);
    }
  }
);


// UPDATE APPOINTMENT STATUS

router.patch(
  "/:id/status",
  authGuard,
  authorize("doctor"),

  async (req, res, next) => {

    try {
      const appointment = await Appointment.findById(
        req.params.id
      );

      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: "Appointment not found"
        });
      }

      const nextStatus = {
        booked: "checked-in",
        "checked-in": "in-consultation",
        "in-consultation": "completed"
      };

      const expectedStatus =
        nextStatus[appointment.status];

      if (
        !expectedStatus ||
        req.body.status !== expectedStatus
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid appointment status transition"
        });
      }

      const updated = await Appointment.findOneAndUpdate(
        {
          _id: appointment._id,
          status: appointment.status
        },
        {
          $set: { status: expectedStatus }
        },
        {
          new: true,
          runValidators: true
        }
      ).populate(
        "doctorId",
        "name specialization"
      );

      if (!updated) {
        return res.status(400).json({
          success: false,
          message: "Appointment status has changed"
        });
      }

      res.status(200).json({
        success: true,
        message: "Appointment status updated",
        appointment: updated
      });

    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;