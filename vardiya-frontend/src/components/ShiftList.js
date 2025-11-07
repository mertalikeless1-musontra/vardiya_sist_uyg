import React from "react";
import "./ShiftList.css";

function ShiftList({ shifts }) {
  if (!shifts.length) {
    return <p className="no-shifts">Henüz vardiya eklenmedi.</p>;
  }

  return (
    <div className="shift-list">
      {shifts.map((shift) => (
        <div key={shift.id} className="shift-card">
          <h3 className="shift-title">Vardiya #{shift.id}</h3>
          <p className="shift-time">
            <strong>Başlangıç:</strong>{" "}
            {new Date(shift.start_time).toLocaleString("tr-TR", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </p>
          <p className="shift-time">
            <strong>Bitiş:</strong>{" "}
            {new Date(shift.end_time).toLocaleString("tr-TR", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ShiftList;
