import React from "react";

export default function Loading() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "70vh",
        background: "var(--color-background)",
        color: "var(--color-primary)",
        fontFamily: "var(--font-sans)",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div
        className="spinner"
        style={{
          width: "48px",
          height: "48px",
          border: "3px solid var(--color-accent-muted)",
          borderTopColor: "var(--color-secondary)",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
          marginBottom: "1.5rem",
        }}
      />
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      <h3 style={{ fontSize: "1.1rem", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
        Caricamento...
      </h3>
      <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginTop: "0.5rem" }}>
        Loading experience...
      </p>
    </div>
  );
}
