"use client";

import { useState } from "react";

function fmt(d) {
  return d.toISOString().split("T")[0];
}

export default function BookingBar() {
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const [checkIn, setCheckIn] = useState(fmt(today));
  const [checkOut, setCheckOut] = useState(fmt(tomorrow));
  const [msg, setMsg] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    setMsg("Availability confirmed! Our team will contact you to complete your booking.");
    setTimeout(() => setMsg(""), 6000);
  };

  return (
    <form className="booking reveal" onSubmit={onSubmit}>
      <div className="field">
        <label>Check In</label>
        <input type="date" value={checkIn} min={fmt(today)} onChange={(e) => setCheckIn(e.target.value)} required />
      </div>
      <div className="field">
        <label>Check Out</label>
        <input type="date" value={checkOut} min={checkIn} onChange={(e) => setCheckOut(e.target.value)} required />
      </div>
      <div className="field">
        <label>Guests</label>
        <select>
          <option>1 Adult</option>
          <option defaultValue>2 Adults</option>
          <option>2 Adults, 1 Child</option>
          <option>Family (4)</option>
          <option>Group (5+)</option>
        </select>
      </div>
      <div className="field">
        <label>Room Type</label>
        <select>
          <option>Any Room</option>
          <option>Deluxe Room</option>
          <option>Superior Room</option>
          <option>Family Room</option>
          <option>Honeymoon Suite</option>
        </select>
      </div>
      <button type="submit" className="btn btn-dark" style={{ height: "48px" }}>
        Check Availability
      </button>
      {msg && (
        <p className="form-msg" style={{ gridColumn: "1 / -1", marginTop: 0 }}>
          {msg}
        </p>
      )}
    </form>
  );
}
