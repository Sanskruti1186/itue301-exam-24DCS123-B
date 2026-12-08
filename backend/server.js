require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const requestLogger = require(
  "./middleware/requestLogger"
);

const {
  notFound,
  errorHandler
} = require("./middleware/errorHandler");

const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes");

const appointmentRoutes = require(
  "./routes/appointmentRoutes"
);

const Appointment = require("./models/Appointment");

require("./listeners/reminderListener");

const app = express();

app.use(requestLogger);

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:4173"
  ],
  exposedHeaders: ["X-Cache"]
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to MediSlot API"
  });
});

app.get("/api/v1/health", (req, res) => {
  res.json({
    success: true,
    message: "MediSlot backend is running"
  });
});

app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/doctors", doctorRoutes);

app.use(
  "/api/v1/appointments",
  appointmentRoutes
);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

async function startServer() {

  try {
    await mongoose.connect(
      process.env.MONGO_URI
    );

    await Appointment.init();

    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(
        "MediSlot server running on port " + PORT
      );
    });

  } catch (error) {
    console.error(
      "Database connection failed:",
      error.message
    );

    process.exit(1);
  }
}

startServer();