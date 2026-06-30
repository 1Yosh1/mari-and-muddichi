import styles from "./Menu.module.css";

/* Place the menu PDF at public/menu.pdf to display it here */

export const metadata = {
  title: "Menu | Mari & Muddichi · Messina",
  description:
    "Esplora il nostro menu: tartare di pesce fresco, panini gourmet, crudi e insalate — Mari & Muddichi, Messina.",
};

export default function MenuPage() {
  return (
    <div className={styles.page}>

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerOverlay} />
        <div className={styles.headerContent}>
          <p className={`${styles.eyebrow} animate-fade-in`}>
            Street Food Gourmet · Messina, Sicilia
          </p>
          <h1 className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Il Nostro Menu
          </h1>
          <p className={styles.headerSubEn}>Our Menu</p>
          <div className="gold-divider animate-fade-in" style={{ animationDelay: "0.2s" }} />
          <p className="animate-fade-in" style={{ animationDelay: "0.3s", fontStyle: "italic" }}>
            Pesce fresco del giorno · ingredienti artigianali · sapori del Mediterraneo
          </p>
        </div>
      </div>

      {/* Allergen Note */}
      <div className={styles.menuNote}>
        <div className={styles.noteContainer}>
          <p>
            * Prodotto abbattuto / <em>Previously frozen</em> &nbsp;·&nbsp; Allergeni su richiesta / <em>Allergens on request</em>
            &nbsp;·&nbsp; <a href="mailto:info@marimuddichi.it">Contattaci / Contact us</a>
          </p>
        </div>
      </div>

      {/* PDF Viewer Section */}
      <div className={styles.pdfWrapper}>

        {/* Download / Open button — always visible */}
        <div className={styles.pdfActions}>
          <a
            href="/menu.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-primary ${styles.pdfDownloadBtn}`}
          >
            ↓ Scarica il Menu PDF
          </a>
        </div>

        {/* Desktop: inline PDF iframe */}
        <iframe
          src="/menu.pdf"
          className={styles.pdfFrame}
          title="Menu Mari &amp; Muddichi"
        />

        {/* Mobile: large CTA card — shown instead of the iframe on small screens */}
        <div className={styles.pdfMobileCta}>
          <div className={styles.pdfMobileCard}>
            <div className={styles.pdfMobileLogo}>
              <span className={styles.pdfLogoScript}>Mari &amp; Muddichi</span>
              <div className="gold-divider" style={{ margin: "1rem auto" }} />
              <p className={styles.pdfMobileTagline}>Street Food Gourmet · Messina</p>
            </div>
            <a
              href="/menu.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-primary ${styles.pdfMobileBtn}`}
            >
              📋 Visualizza il Menu
            </a>
            <p className={styles.pdfMobileNote}>
              Apre il PDF in una nuova scheda · Opens PDF in new tab
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
