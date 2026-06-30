import styles from "./QR.module.css";
import QRPrintButton from "./QRPrintButton";

export const metadata = {
  title: "QR Code — Menu | Mari & Muddichi · Messina",
  description: "Scansiona il QR code per visualizzare il menu di Mari & Muddichi.",
};

export default function QRPage() {
  const menuUrl = "https://mari-and-muddichi.vercel.app/menu";
  const qrApiUrl = `https://chart.googleapis.com/chart?chs=300x300&cht=qr&chl=${encodeURIComponent(menuUrl)}&choe=UTF-8`;

  return (
    <div className={styles.page}>

      {/* Print button — hidden in print media, requires client JS */}
      <QRPrintButton />

      <div className={styles.card}>

        {/* Logo / Restaurant name */}
        <div className={styles.logoArea}>
          <span className={styles.logoScript}>Mari &amp; Muddichi</span>
          <p className={styles.logoTagline}>Street Food Gourmet · Messina, Sicilia</p>
          <div className={styles.goldDivider} />
        </div>

        {/* QR Code image via Google Charts API */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div className={styles.qrWrapper}>
          <img
            src={qrApiUrl}
            alt="QR code che rimanda al menu di Mari &amp; Muddichi"
            className={styles.qrImage}
            width={300}
            height={300}
          />
        </div>

        {/* Caption */}
        <div className={styles.caption}>
          <p className={styles.captionIt}>Scansiona per vedere il Menu</p>
          <p className={styles.captionEn}>Scan to see the Menu</p>
          <p className={styles.captionUrl}>{menuUrl}</p>
        </div>

      </div>
    </div>
  );
}
