import React from "react";

function AppointmentList({ appointments, deleteAppointment }) {
  return (
    <div className="card-container">
      {appointments.map((appt, index) => (
        <div className="card" key={index}>
          <h3>{appt.patient}</h3>
          <p><strong>Doctor:</strong> {appt.doctor}</p>
          <p><strong>Department:</strong> {appt.department}</p>
          <p><strong>Date:</strong> {appt.date}</p>
          <p><strong>Time:</strong> {appt.time}</p>

          <button onClick={() => deleteAppointment(index)}>
            Cancel
          </button>
        </div>
      ))}
    </div>
  );
}

export default AppointmentList;