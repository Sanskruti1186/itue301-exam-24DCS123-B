# MediSlot - Clinic Appointment Booking System

ITUE301 - Advanced Web Development Frameworks
Practical Examination - Set B

## Project Overview

MediSlot is a full-stack clinic appointment booking
system that allows patients to book, track and cancel
appointments and doctors to manage appointment status.

## Technology Stack

- React with Vite
- Node.js and Express.js
- MongoDB and Mongoose
- JWT and bcrypt
- Node-cache
- Node.js EventEmitter

## Frontend Setup

1. cd frontend
2. npm install
3. npm run dev

Frontend URL: http://localhost:5173

## Backend Setup

1. cd backend
2. npm install
3. Create .env using .env.example
4. npm start

Backend URL: http://localhost:5000

## MongoDB Setup

Install and start MongoDB Community Server.
Set MONGO_URI in the backend .env file.

## Development Progress

- Phase 1: Project initialization
- Phase 2: Frontend development
- Phase 3: Backend and database
- Phase 4: API integration
- Phase 5: Testing and documentation

## Task 2 - Bundle Size Comparison

| Build type | Main JS bundle size | Gzip size |
|------------|---------------------|-----------|
| Before lazy loading | 300.06 kB | 94.78 kB |
| After lazy loading | 298.58 kB | 95.06 kB |

Lazy loading separates the DoctorPanel component
into an independent JavaScript chunk. This chunk
is downloaded only when an authorized doctor opens
the doctor panel, reducing the initial bundle size.

## Task 3 - Richardson Maturity Model

MediSlot follows Level 2 of the Richardson Maturity
Model because it uses resource-based URLs, proper
HTTP methods and meaningful HTTP status codes.

Level 3 is not implemented because the API does
not provide hypermedia links (HATEOAS).

## Task 4 - Business Rules

- Patients can book and cancel appointments.
- Duplicate bookings are prevented.
- Video consultations receive a 20% discount.
- Appointment fees are calculated on the server.
- Only booked appointments can be cancelled.
- Doctors can update appointment status.
- MongoDB stores all appointment records permanently.
- Mongoose validates data before saving.

## Task 5 - Caching and Event-Driven Processing

Doctor information is cached using node-cache
with a TTL of 60 seconds.

Cache MISS retrieves data from MongoDB.
Cache HIT retrieves data from memory.
Updating doctor availability invalidates the cache.

The custom EventEmitter simulates an SMS reminder
with a two-second delay without blocking the API.

During testing, the booking API responded in 11 ms,
while the reminder completed after approximately
2.01 seconds.

## Task 5 - Scaling Analysis

1. Multiple backend instances have separate local
   caches. Redis can provide a shared cache.

2. EventEmitter runs inside one server process.
   RabbitMQ can provide reliable background processing.

3. Simultaneous bookings can cause race conditions.
   A partial unique MongoDB compound index prevents
   conflicting non-cancelled appointments.

4. Stateless JWT authentication and shared services
   allow multiple backend instances to work behind
   a load balancer.

## Database Seeding

Run the following command inside the backend folder:

node seed.js

## Local Test Accounts

Patient:
- Email: patient@example.com
- Password: patient123

Doctor:
- Email: doctor@example.com
- Password: doctor123

These are local demonstration accounts only.

## API Testing Results

| Test | HTTP Status | Result |
|------|-------------|--------|
| Patient login | 200 | Passed |
| Appointment booking | 201 | Passed |
| Duplicate booking | 409 | Passed |
| Invalid phone number | 400 | Passed |
| Missing authentication | 401 | Passed |

## Conclusion

MediSlot provides a responsive clinic appointment
booking system using React, Express and MongoDB.
The application supports authentication, appointment
management, database validation, lazy loading,
caching and asynchronous reminder processing.