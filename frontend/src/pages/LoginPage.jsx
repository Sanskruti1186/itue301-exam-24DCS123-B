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

import api from "../services/api";
import toast from "react-hot-toast";

export default function LoginPage() {

  const navigate = useNavigate();
  const { login } = useAuth();

  const [register, setRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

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

  async function handleSubmit(e) {

    e.preventDefault();

    if (form.password.length < 6) {
      toast.error("Password must have at least 6 characters");
      return;
    }

    if (register && !/^\d{10}$/.test(form.phone)) {
      toast.error("Enter a valid 10-digit phone number");
      return;
    }

    setLoading(true);

    try {

      if (register) {

        await api.post("/auth/register", form);

        toast.success("Account created successfully!");

        setRegister(false);

      } else {

        const response = await api.post("/auth/login", {
          email: form.email,
          password: form.password
        });

        const { user, token } = response.data;

        login(user, token);

        toast.success("Welcome, " + user.name + "!");

        navigate(
          user.role === "doctor" ? "/doctor" : "/book"
        );
      }

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to connect to the server"
      );

    } finally {

      setLoading(false);
    }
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
              <ShieldCheck size={18} />
              Secure authentication
            </span>

            <span>
              <CalendarCheck size={18} />
              Easy scheduling
            </span>

          </div>

        </div>

        <div className="visual-footer">
          MEDISLOT HEALTHCARE PLATFORM
        </div>

      </section>

      <section className="auth-form-section">

        <div className="auth-form-wrapper">

          <span className="eyebrow">
            YOUR HEALTHCARE EXPERIENCE
          </span>

          <h2>
            {register
              ? "Create your account"
              : "Welcome back."}
          </h2>

          <p className="muted">
            {register
              ? "Start your healthcare journey with MediSlot."
              : "Sign in to manage your healthcare journey."}
          </p>

          <form
            onSubmit={handleSubmit}
            className="auth-form"
          >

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
                  maxLength={10}
                  required
                />

              </label>

            )}

            <label>
              Password

              <div className="password-field">

                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  minLength={6}
                  required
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

            <button
              className="primary-button full-width"
              disabled={loading}
            >

              {loading
                ? "Please wait..."
                : register
                  ? "Create account"
                  : "Sign in"}

              <ArrowRight size={19} />

            </button>

          </form>

          <p className="auth-switch">

            {register
              ? "Already have an account?"
              : "New to MediSlot?"}

            <button
              className="text-button"
              onClick={() => setRegister(!register)}
            >
              {register
                ? "Sign in"
                : "Create an account"}
            </button>

          </p>

          <div className="security-note">
            <ShieldCheck size={16} />
            Your account is protected with secure authentication.
          </div>

        </div>

      </section>

    </main>
  );
}