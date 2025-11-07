import React, { useEffect, useState } from "react";
import ShiftList from "./components/ShiftList";
import ShiftForm from "./components/ShiftForm";
import "./App.css";

function App() {
  const [shifts, setShifts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/employees/1/shifts")
      .then((res) => res.json())
      .then((data) => setShifts(data))
      .catch((err) => console.error("API hatası:", err));
  }, []);

  const handleShiftAdded = (newShift) => {
    setShifts((prev) => [...prev, newShift]);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Vardiya Sistemi</h1>
        <p className="app-subtitle">Personel vardiyalarını kolayca yönetin</p>
      </header>

      <main className="app-main">
        <ShiftForm onShiftAdded={handleShiftAdded} />
        <ShiftList shifts={shifts} />
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 Vardiya Sistemi</p>
      </footer>
    </div>
  );
}

export default App;
