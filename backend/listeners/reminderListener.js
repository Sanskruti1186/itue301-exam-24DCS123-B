const appointmentEvents = require(
  "../events/appointmentEvents"
);

appointmentEvents.on(
  "appointment-booked",

  async (appointment) => {

    try {
      console.log(
        "[REMINDER] start",
        new Date().toISOString(),
        appointment.appointmentNo
      );

      await new Promise((resolve) => {
        setTimeout(resolve, 2000);
      });

      console.log(
        "[REMINDER] done",
        new Date().toISOString(),
        appointment.appointmentNo,
        appointment.doctorName,
        appointment.date,
        appointment.timeSlot
      );

    } catch (error) {
      console.error(
        "[REMINDER] error:",
        error.message
      );
    }
  }
);