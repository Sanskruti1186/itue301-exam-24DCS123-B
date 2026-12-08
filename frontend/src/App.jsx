import React, { useState, lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./context/AuthContext";

import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

import LoginPage from "./pages/LoginPage";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import MyAppointmentsPage from "./pages/MyAppointmentsPage";

import "./index.css";

const DoctorPanel = lazy(
  () => import("./pages/DoctorPanel")
);

function App() {
  const [appointments, setAppointments] = useState([]);

  return (
    <BrowserRouter>

      <AuthProvider>

        <NavBar />

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              borderRadius: "12px",
              padding: "14px"
            }
          }}
        />

        <Routes>

          <Route path="/" element={<LoginPage />} />

          <Route
            path="/book"
            element={
              <ProtectedRoute>
                <BookAppointmentPage
                  appointments={appointments}
                  setAppointments={setAppointments}
                />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-appointments"
            element={
              <ProtectedRoute>
                <MyAppointmentsPage
                  appointments={appointments}
                  setAppointments={setAppointments}
                />
              </ProtectedRoute>
            }
          />

          <Route
            path="/doctor"
            element={
              <ProtectedRoute role="doctor">
                <Suspense
                  fallback={
                    <div className="loading-screen">
                      <div className="spinner"></div>
                      <p>Loading doctor tools...</p>
                    </div>
                  }
                >
                  <DoctorPanel
                    appointments={appointments}
                    setAppointments={setAppointments}
                  />
                </Suspense>
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </AuthProvider>

    </BrowserRouter>
  );
}

export default App;