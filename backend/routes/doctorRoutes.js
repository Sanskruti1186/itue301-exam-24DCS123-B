const express = require("express");
const Doctor = require("../models/Doctor");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const cache = require("../config/cache");

const router = express.Router();

router.get("/", async (req, res, next) => {

  try {
    const cachedDoctors = cache.get("doctors:all");

    if (cachedDoctors !== undefined) {
      res.set("X-Cache", "HIT");

      return res.status(200).json({
        success: true,
        doctors: cachedDoctors
      });
    }

    const doctors = await Doctor.find().lean();

    cache.set("doctors:all", doctors);

    res.set("X-Cache", "MISS");

    res.status(200).json({
      success: true,
      doctors
    });

  } catch (error) {
    next(error);
  }
});

router.patch(
  "/:id",
  authGuard,
  authorize("doctor"),

  async (req, res, next) => {

    try {
      const doctor = await Doctor.findById(req.params.id);

      if (!doctor) {
        return res.status(404).json({
          success: false,
          message: "Doctor not found"
        });
      }

      if (
        req.body.isAvailable !== undefined &&
        typeof req.body.isAvailable !== "boolean"
      ) {
        return res.status(400).json({
          success: false,
          message: "isAvailable must be a Boolean"
        });
      }

      doctor.isAvailable =
        req.body.isAvailable ?? !doctor.isAvailable;

      await doctor.save();

      cache.del("doctors:all");

      res.status(200).json({
        success: true,
        message: "Doctor availability updated",
        doctor
      });

    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;