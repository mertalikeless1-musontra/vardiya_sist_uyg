import React, { useState } from "react";
import "./ShiftForm.css";

function ShiftForm({ onShiftAdded }) {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const apiBase = window.location.origin.replace("3001", "3000");

    fetch(`${apiBase}/shifts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        shift: {
          start_time: startTime,
          end_time: endTime,
          employee_id: 1,
        },
      }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData?.errors?.[0] || "Vardiya eklenemedi");
        }
        return res.json();
      })
      .then((newShift) => {
        onShiftAdded(newShift);
        setStartTime("");
        setEndTime("");
      })
      .catch((err) => {
        alert("Hata: " + err.message);
        console.error("Vardiya ekleme hatası:", err);
      });
  };

  return (
    <form className="shift-form" onSubmit={handleSubmit}>
      <h2 className="form-title">Yeni Vardiya Ekle</h2>

      <div className="form-group">
        <label htmlFor="start_time">Başlangıç:</label>
        <input
          id="start_time"
          name="start_time"
          type="datetime-local"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="end_time">Bitiş:</label>
        <input
          id="end_time"
          name="end_time"
          type="datetime-local"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          required
        />
      </div>

      <button className="submit-button" type="submit">Ekle</button>
    </form>
  );
}

export default ShiftForm;
