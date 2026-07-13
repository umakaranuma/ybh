"use client";

import { useState } from "react";

export default function EnquiryForm() {
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setMsg("");
    // Front-end only demo. Wire this to an email service / API to receive real enquiries.
    setTimeout(() => {
      setSending(false);
      e.target.reset();
      setMsg("Thank you! Your enquiry has been received. Our team will contact you within 24 hours.");
      setTimeout(() => setMsg(""), 7000);
    }, 900);
  };

  return (
    <form className="form-card reveal d1" onSubmit={onSubmit}>
      <h3 style={{ fontSize: "1.8rem", marginBottom: "6px" }}>Make an Enquiry</h3>
      <p style={{ color: "var(--ink-500)", fontSize: "0.9rem", marginBottom: "24px" }}>
        Fill in your details and our team will get back to you within 24 hours.
      </p>

      <div className="form-row">
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" required placeholder="Your name" />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input type="tel" required placeholder="+94 ..." />
        </div>
      </div>

      <div className="form-group">
        <label>Email</label>
        <input type="email" required placeholder="you@email.com" />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Enquiry Type</label>
          <select>
            <option>Room Booking</option>
            <option>Table Reservation</option>
            <option>Wedding</option>
            <option>Birthday / Function</option>
            <option>Corporate Event</option>
            <option>Other</option>
          </select>
        </div>
        <div className="form-group">
          <label>Preferred Date</label>
          <input type="date" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Guests</label>
          <input type="number" min="1" defaultValue={2} />
        </div>
        <div className="form-group">
          <label>Room / Venue</label>
          <select>
            <option>Any</option>
            <option>Deluxe Room</option>
            <option>Superior Room</option>
            <option>Family Room</option>
            <option>Honeymoon Suite</option>
            <option>The Grand Hall</option>
            <option>The Function Hall</option>
            <option>Courtyard &amp; Garden</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Message</label>
        <textarea placeholder="Tell us a little about what you're planning..."></textarea>
      </div>

      <button type="submit" className="btn btn-gold" style={{ width: "100%", justifyContent: "center" }} disabled={sending}>
        {sending ? "Sending…" : "Send Enquiry"}
      </button>

      {msg && <p className="form-msg">{msg}</p>}
      <p className="form-note">We respect your privacy — your details are never shared.</p>
    </form>
  );
}
