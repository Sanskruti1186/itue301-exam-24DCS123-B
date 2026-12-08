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