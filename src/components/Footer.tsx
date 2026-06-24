import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>

        <div className={styles.brand}>
          <h3>Mari <span>&amp;</span> Muddichi</h3>
          <p>Cucina di mare d'autore nel cuore di Messina — ingredienti locali, sapori senza confini.</p>
        </div>

        <div className={styles.column}>
          <h4>Dove Siamo</h4>
          <address className={styles.address}>
            <p>Via del Porto, 14</p>
            <p>98122 Messina (ME)</p>
            <p>Sicilia, Italia</p>
          </address>
        </div>

        <div className={styles.column}>
          <h4>Orari</h4>
          <p>Mar – Dom: 19:00 – 23:00</p>
          <p>Lunedì: Chiuso</p>
          <p className={styles.reservNote}>Prenotazione consigliata</p>
        </div>

        <div className={styles.column}>
          <h4>Contatti</h4>
          <p><a href="tel:+390901234567">+39 090 123 4567</a></p>
          <p><a href="mailto:info@marimuddichi.it">info@marimuddichi.it</a></p>
          <Link href="/reservations" className={styles.reservLink}>
            Prenota un Tavolo →
          </Link>
        </div>

      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} Mari &amp; Muddichi. Tutti i diritti riservati.</p>
        <p className={styles.credit}>Ristorante di pesce · Messina, Sicilia</p>
      </div>
    </footer>
  );
}
