"use client";

import React, { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Global boundary error caught:", error);
  }, [error]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "75vh",
        background: "var(--color-background)",
        color: "var(--color-primary)",
        fontFamily: "var(--font-sans)",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <span style={{ fontSize: "3rem", marginBottom: "1rem" }} aria-hidden="true">
        ⚠️
      </span>
      <h2 style={{ fontSize: "1.8rem", color: "var(--color-primary)", fontWeight: 400, fontFamily: "var(--font-serif)" }}>
        Si è verificato un errore
      </h2>
      <p style={{ fontSize: "0.95rem", color: "var(--color-text-muted)", marginTop: "0.5rem", marginBottom: "2rem" }}>
        Qualcosa è andato storto. Something went wrong.
      </p>
      <button
        onClick={() => reset()}
        className="btn btn-primary"
        style={{
          padding: "0.8rem 2.2rem",
          cursor: "pointer",
        }}
      >
        Riprova / Try Again
      </button>
    </div>
  );
}
