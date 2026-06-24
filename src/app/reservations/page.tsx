"use client";

import { useState } from "react";
import styles from "./Reservations.module.css";

export default function ReservationsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    specialRequests: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setMessage("Your reservation request has been received. We will confirm shortly.");
        setFormData({ name: "", email: "", date: "", time: "", guests: "2", specialRequests: "" });
      } else {
        const errorData = await response.json();
        setStatus("error");
        setMessage(errorData.error || "An error occurred while submitting your reservation.");
      }
    } catch (err) {
      setStatus("error");
      setMessage("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerOverlay}></div>
        <div className={styles.headerContent}>
          <h1 className="animate-fade-in">Reservations</h1>
          <p className="animate-fade-in" style={{ animationDelay: '0.2s' }}>Reserve your table by the sea.</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.formWrapper}>
          {status === "success" ? (
            <div className={styles.successMessage}>
              <h2>Thank You!</h2>
              <p>{message}</p>
              <button onClick={() => setStatus("idle")} className="btn btn-outline" style={{ marginTop: '2rem' }}>
                Make Another Reservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="date">Date</label>
                  <input type="date" id="date" name="date" required value={formData.date} onChange={handleChange} />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="time">Time</label>
                  <input type="time" id="time" name="time" required value={formData.time} onChange={handleChange} />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="guests">Guests</label>
                  <select id="guests" name="guests" required value={formData.guests} onChange={handleChange}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="specialRequests">Special Requests</label>
                <textarea 
                  id="specialRequests" 
                  name="specialRequests" 
                  rows={4} 
                  value={formData.specialRequests} 
                  onChange={handleChange}
                  placeholder="Dietary requirements, celebrations, etc."
                ></textarea>
              </div>

              {status === "error" && <p className={styles.errorMessage}>{message}</p>}

              <div className={styles.submitRow}>
                <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
                  {status === "submitting" ? "Submitting..." : "Book Table"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
