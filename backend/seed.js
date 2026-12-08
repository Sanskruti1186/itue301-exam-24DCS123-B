require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const Doctor = require("./models/Doctor");
const User = require("./models/User");

async function seedDatabase() {

  try {
    await mongoose.connect(
      process.env.MONGO_URI
    );

    const doctors = [
      {
        name: "Dr. Aarav Mehta",
        specialization: "Cardiology",
        consultationFee: 800,
        isAvailable: true
      },
      {
        name: "Dr. Riya Sharma",
        specialization: "Dermatology",
        consultationFee: 600,
        isAvailable: true
      },
      {
        name: "Dr. Neel Patel",
        specialization: "General Medicine",
        consultationFee: 500,
        isAvailable: false
      }
    ];

    for (const doctor of doctors) {
      await Doctor.updateOne(
        { name: doctor.name },
        { $setOnInsert: doctor },
        { upsert: true }
      );
    }

    const accounts = [
      {
        name: "MediSlot Doctor",
        email: "doctor@example.com",
        password: "doctor123",
        phone: "9876543210",
        role: "doctor"
      },
      {
        name: "Demo Patient",
        email: "patient@example.com",
        password: "patient123",
        phone: "9876543211",
        role: "patient"
      }
    ];

    for (const account of accounts) {

      const existing = await User.findOne({
        email: account.email
      });

      if (!existing) {
        await User.create({
          ...account,
          password: await bcrypt.hash(
            account.password,
            10
          )
        });
      }
    }

    console.log("Three doctors seeded successfully");
    console.log("Demo accounts created successfully");

  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();