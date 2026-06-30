"use client";

import styles from "./QR.module.css";

export default function QRPrintButton() {
  return (
    <button
      id="qr-print-btn"
      className={`btn btn-outline ${styles.printBtn}`}
      onClick={() => window.print()}
    >
      🖨 Stampa / Print
    </button>
  );
}
