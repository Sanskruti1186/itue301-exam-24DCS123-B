import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  HeartPulse,
  ArrowRight,
  ShieldCheck,
  CalendarCheck,
  Eye,
  EyeOff,
  Stethoscope,
  Activity
} from "lucide-react";
import toast from "react-hot-toast";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [register, setRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("patient");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (form.password.length < 6) {
      toast.error("Password must have at least 6 characters");
      return;
    }

    if (register && !/^\d{10}$/.test(form.phone)) {
      toast.error("Enter a valid 10-digit phone number");
      return;
    }

    if (register) {
      setRegister(false);
      toast.success("Preview registration successful. Please sign in.");
      return;
    }

    const user = {
      name: form.name || form.email.split("@")[0],
      email: form.email,
      role: role
    };

    login(user, "frontend-preview-token");

    toast.success("Welcome to MediSlot!");

    navigate(role === "doctor" ? "/doctor" : "/book");
  }

  return (
    <main className="auth-layout">

      <section className="auth-visual">

        <div className="visual-brand">
          <HeartPulse size={30} />
          MediSlot.
        </div>

        <div className="visual-content">

          <span className="eyebrow light">
            HEALTHCARE MADE HUMAN
          </span>

          <h1>
            Your health.
            <br />
            Your time.
            <br />
            <em>Our priority.</em>
          </h1>

          <p>
            A simpler way to connect with trusted doctors,
            schedule appointments and manage your healthcare.
          </p>

          <div className="health-orbit">
            <div className="orbit-ring ring-one"></div>
            <div className="orbit-ring ring-two"></div>
            <div className="orbit-center">
              <HeartPulse size={85} strokeWidth={1.5} />
            </div>
            <div className="floating-icon float-one">
              <CalendarCheck size={25} />
            </div>
            <div className="floating-icon float-two">
              <Stethoscope size={25} />
            </div>
            <div className="floating-icon float-three">
              <Activity size={25} />
            </div>
          </div>

          <div className="visual-features">
            <span>
              <ShieldCheck size={18} /> Secure by design
            </span>
            <span>
              <CalendarCheck size={18} /> Easy scheduling
            </span>
          </div>

        </div>

        <div className="visual-footer">
          MEDISLOT HEALTHCARE PLATFORM
        </div>

      </section>

      <section className="auth-form-section">

        <div className="auth-form-wrapper">

          <span className="eyebrow">PATIENT EXPERIENCE</span>

          <h2>
            {register ? "Create your account" : "Welcome back."}
          </h2>

          <p className="muted">
            {register
              ? "Start your healthcare journey with MediSlot."
              : "Sign in to manage your healthcare journey."}
          </p>

          <div className="preview-notice">
            Frontend preview — authentication will be connected
            to the backend in the integration phase.
          </div>

          <form onSubmit={handleSubmit} className="auth-form">

            {register && (
              <label>
                Full name
                <input
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </label>
            )}

            <label>
              Email address
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            {register && (
              <label>
                Phone number
                <input
                  name="phone"
                  placeholder="10-digit phone number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  maxLength={10}
                />
              </label>
            )}

            <label>
              Password

              <div className="password-field">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />

                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>

              </div>
            </label>

            {!register && (
              <label>
                Preview role

                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="patient">Patient</option>
                  <option value="doctor">Doctor</option>
                </select>
              </label>
            )}

            <button className="primary-button full-width">
              {register ? "Create account" : "Sign in"}
              <ArrowRight size={19} />
            </button>

          </form>

          <p className="auth-switch">
            {register ? "Already have an account?" : "New to MediSlot?"}

            <button
              onClick={() => setRegister(!register)}
              className="text-button"
            >
              {register ? "Sign in" : "Create an account"}
            </button>
          </p>

          <div className="security-note">
            <ShieldCheck size={16} />
            Designed for a better healthcare experience.
          </div>

        </div>

      </section>

    </main>
  );
}