export const doctors = [
  {
    _id: "doctor1",
    name: "Dr. Aarav Mehta",
    specialization: "Cardiology",
    consultationFee: 800,
    isAvailable: true
  },
  {
    _id: "doctor2",
    name: "Dr. Riya Sharma",
    specialization: "Dermatology",
    consultationFee: 600,
    isAvailable: true
  },
  {
    _id: "doctor3",
    name: "Dr. Neel Patel",
    specialization: "General Medicine",
    consultationFee: 500,
    isAvailable: false
  }
];

export const timeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30"
];

export const statuses = [
  "booked",
  "checked-in",
  "in-consultation",
  "completed",
  "cancelled"
];

export function localDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return [year, month, day].join("-");
}