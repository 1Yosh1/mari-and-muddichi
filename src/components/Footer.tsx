import styles from "./Footer.module.css";

import { LogoMark } from "./LogoMark";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>

        {/* Brand column */}
        <div className={styles.brand}>
          {/* Logo */}
          <div className={styles.logoWrapper}>
            <LogoMark style={{ width: 85, height: 'auto', color: 'var(--color-white)' }} />
          </div>
          <h3>Mari <span>&amp;</span> Muddichi</h3>
          <p className={styles.brandIt}>
            Cucina di mare d&apos;autore nel cuore di Messina — ingredienti locali, sapori senza confini.
          </p>
          <p className={styles.brandEn}>
            Artisanal seafood in the heart of Messina — local ingredients, boundless flavour.
          </p>
        </div>

        <div className={styles.column}>
          <h4>Dove Siamo <span>/ Where</span></h4>
          <address className={styles.address}>
            <p>Via del Porto, 14</p>
            <p>98122 Messina (ME)</p>
            <p>Sicilia, Italia</p>
          </address>
        </div>

        <div className={styles.column}>
          <h4>Orari <span>/ Hours</span></h4>
          <p>Mar – Dom: 19:00 – 23:00</p>
          <p>Lunedì: Chiuso / <em>Closed</em></p>
          <p className={styles.reservNote}>Disponibile anche a domicilio / <em>Available for delivery</em></p>
        </div>

        <div className={styles.column}>
          <h4>Contatti <span>/ Contact</span></h4>
          <p><a href="tel:+390901234567">+39 090 123 4567</a></p>
          <p><a href="mailto:info@marimuddichi.it">info@marimuddichi.it</a></p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <a href="https://glovoapp.com/" target="_blank" rel="noopener noreferrer" className={styles.reservLink}>
              Ordina su Glovo →
            </a>
            <a href="https://www.justeat.it/" target="_blank" rel="noopener noreferrer" className={styles.reservLink}>
              Ordina su Just Eat →
            </a>
          </div>
        </div>

      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} Mari &amp; Muddichi. Tutti i diritti riservati.</p>
        <p className={styles.credit}>Street Food Gourmet · Messina, Sicilia · 🇮🇹</p>
      </div>
    </footer>
  );
}
