import React, { useState } from "react";
import "./App.css";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";
import Navbar from "./components/Navbar";

function App() {
  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState("");

  const addAppointment = (newAppointment) => {
    const exists = appointments.some(
      (appt) =>
        appt.doctor === newAppointment.doctor &&
        appt.date === newAppointment.date &&
        appt.time === newAppointment.time
    );

    if (exists) {
      setMessage("⚠️ This doctor already has an appointment at this time.");
      return;
    }

    setAppointments([...appointments, newAppointment]);
    setMessage("✅ Appointment booked successfully!");
  };

  const deleteAppointment = (index) => {
    const updated = appointments.filter((_, i) => i !== index);
    setAppointments(updated);
    setMessage("❌ Appointment cancelled.");
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <h2>Total Appointments: {appointments.length}</h2>
        {message && <p className="message">{message}</p>}

        <AppointmentForm addAppointment={addAppointment} />

        {appointments.length === 0 ? (
          <p className="no-data">No appointments available</p>
        ) : (
          <AppointmentList
            appointments={appointments}
            deleteAppointment={deleteAppointment}
          />
        )}
      </div>
    </div>
  );
}

export default App;