import React, { useState } from "react";

function AppointmentForm({ addAppointment }) {
  const [form, setForm] = useState({
    patient: "",
    doctor: "",
    department: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!Object.values(form).every(Boolean)) {
      alert("Please fill all fields");
      return;
    }

    addAppointment(form);

    setForm({
      patient: "",
      doctor: "",
      department: "",
      date: "",
      time: "",
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="patient" placeholder="Patient Name" value={form.patient} onChange={handleChange} />
      <input name="doctor" placeholder="Doctor Name" value={form.doctor} onChange={handleChange} />
      <input name="department" placeholder="Department" value={form.department} onChange={handleChange} />
      <input type="date" name="date" value={form.date} onChange={handleChange} />
      <input type="time" name="time" value={form.time} onChange={handleChange} />

      <button type="submit">Book Appointment</button>
    </form>
  );
}

export default AppointmentForm;