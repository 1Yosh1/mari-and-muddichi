import styles from "./Shop.module.css";

export const metadata = {
  title: "Shop | Mari & Muddichi · Messina",
  description: "Ordina a domicilio con Glovo e Just Eat, oppure acquista i nostri prodotti artigianali su eBay. Mari & Muddichi, Messina.",
};

export default function ShopPage() {
  return (
    <div className={styles.page}>

      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>Mari &amp; Muddichi · Messina</p>
          <h1 className={`animate-fade-in ${styles.heroTitle}`}>Shop Online</h1>
          <div className="gold-divider animate-fade-in" style={{ animationDelay: "0.2s" }} />
          <p className={`animate-fade-in ${styles.heroSub}`} style={{ animationDelay: "0.3s" }}>
            Ordina a domicilio o acquista i nostri prodotti
          </p>
        </div>
      </div>

      <div className={styles.sections}>

        {/* ── Delivery Section ──────────────────────────────── */}
        <section className={styles.section} aria-labelledby="delivery-heading">
          <div className={styles.sectionHeader}>
            <h2 id="delivery-heading" className={styles.sectionTitle}>Ordina a Domicilio</h2>
            <p className={styles.sectionSubtitle}>Order for Delivery</p>
            <div className={styles.sectionDivider} />
          </div>

          <div className={styles.deliveryGrid}>

            {/* Glovo */}
            <div className={styles.deliveryCard}>
              <div className={styles.deliveryLogo} style={{ background: "#ff8000" }}>
                <span className={styles.deliveryLogoText}>G</span>
              </div>
              <h3 className={styles.deliveryName}>Glovo</h3>
              <p className={styles.deliveryDesc}>Consegna rapida a domicilio · Fast home delivery</p>
              <a
                id="glovo-link"
                href="https://glovoapp.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-primary ${styles.deliveryBtn}`}
              >
                Ordina su Glovo
              </a>
              <p className={styles.placeholderNote}>[Aggiornare con il link del ristorante su Glovo]</p>
            </div>

            {/* Just Eat */}
            <div className={styles.deliveryCard}>
              <div className={styles.deliveryLogo} style={{ background: "#ff8000" }}>
                <span className={styles.deliveryLogoText}>JE</span>
              </div>
              <h3 className={styles.deliveryName}>Just Eat</h3>
              <p className={styles.deliveryDesc}>Consegna a casa in pochi click · Home delivery in a few clicks</p>
              <a
                id="justeat-link"
                href="https://www.justeat.it/"
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-primary ${styles.deliveryBtn}`}
              >
                Ordina su Just Eat
              </a>
              <p className={styles.placeholderNote}>[Aggiornare con il link del ristorante su Just Eat]</p>
            </div>

          </div>
        </section>

        {/* ── eBay Section ─────────────────────────────────── */}
        <section className={styles.section} aria-labelledby="ebay-heading">
          <div className={styles.sectionHeader}>
            <h2 id="ebay-heading" className={styles.sectionTitle}>I Nostri Prodotti</h2>
            <p className={styles.sectionSubtitle}>Our Products</p>
            <div className={styles.sectionDivider} />
          </div>

          <div className={styles.ebayWrapper}>
            <div className={styles.ebayCard}>
              {/* eBay wordmark */}
              <div className={styles.ebayBrand} aria-label="eBay">
                <span className={styles.ebayE}>e</span>
                <span className={styles.ebayB}>b</span>
                <span className={styles.ebayA}>a</span>
                <span className={styles.ebayY}>y</span>
              </div>

              <div className={styles.ebayContent}>
                <h3 className={styles.ebayTitle}>I Nostri Prodotti su eBay</h3>
                <p className={styles.ebayDesc}>
                  Acquista i nostri prodotti artigianali direttamente su eBay.
                  <br />
                  <em>Buy our artisan products directly on eBay.</em>
                </p>
                <a
                  id="ebay-link"
                  href="https://www.ebay.it/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${styles.ebayBtn}`}
                >
                  Visita il nostro eBay →
                </a>
                <p className={styles.placeholderNote}>[Aggiornare con il link dello shop eBay]</p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
