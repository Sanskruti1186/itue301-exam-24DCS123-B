import React from "react";
import "./index.css";

function App() {
  return (
    <main className="welcome">
      <div className="welcome-card">
        <div className="logo">+</div>
        <span className="tag">SMART HEALTHCARE</span>

        <h1>Medi<span>Slot.</span></h1>

        <p>
          Better healthcare starts with a simpler appointment.
        </p>

        <div className="status">
          <span className="status-dot"></span>
          Frontend initialized successfully
        </div>
      </div>
    </main>
  );
}

export default App;