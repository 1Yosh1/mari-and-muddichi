"use client";

import { useState } from "react";
import styles from "./Reservations.module.css";

export default function ReservationsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "20:00",
    guests: "2",
    specialRequests: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const text = `Nuova Prenotazione 🍽️
Nome: ${formData.name}
Email: ${formData.email}
Data: ${formData.date}
Ora: ${formData.time}
Ospiti: ${formData.guests}
${formData.specialRequests ? `Richieste Speciali: ${formData.specialRequests}` : ''}`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/393455298953?text=${encodedText}`, '_blank');
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerOverlay}></div>
        <div className={styles.headerContent}>
          <h1 className="animate-fade-in">Prenota / Reservations</h1>
          <p className="animate-fade-in" style={{ animationDelay: '0.2s' }}>Prenota il tuo tavolo · Reserve your table</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.formWrapper}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Full Name / Nome</label>
                  <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email Address / Email</label>
                  <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="date">Date / Data</label>
                  <input type="date" id="date" name="date" required value={formData.date} onChange={handleChange} />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="time">Time / Orario</label>
                  <select id="time" name="time" required value={formData.time} onChange={handleChange}>
                    <optgroup label="Pranzo (Lunch)">
                      <option value="12:15">12:15</option>
                      <option value="12:45">12:45</option>
                      <option value="13:15">13:15</option>
                      <option value="13:45">13:45</option>
                      <option value="14:15">14:15</option>
                      <option value="14:45">14:45</option>
                      <option value="15:15">15:15</option>
                      <option value="15:45">15:45</option>
                    </optgroup>
                    <optgroup label="Cena (Dinner)">
                      <option value="19:30">19:30</option>
                      <option value="20:00">20:00</option>
                      <option value="20:30">20:30</option>
                      <option value="21:00">21:00</option>
                      <option value="21:30">21:30</option>
                      <option value="22:00">22:00</option>
                      <option value="22:30">22:30</option>
                    </optgroup>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="guests">Guests / Ospiti</label>
                  <select id="guests" name="guests" required value={formData.guests} onChange={handleChange}>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Persona' : 'Persone'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="specialRequests">Special Requests / Richieste Speciali</label>
                <textarea 
                  id="specialRequests" 
                  name="specialRequests" 
                  rows={4} 
                  value={formData.specialRequests} 
                  onChange={handleChange}
                  placeholder="Dietary requirements, celebrations, etc."
                ></textarea>
              </div>

              <div className={styles.submitRow}>
                <button type="submit" className="btn btn-primary">
                  Prenota su WhatsApp
                </button>
              </div>
            </form>
        </div>
      </div>
    </div>
  );
}
