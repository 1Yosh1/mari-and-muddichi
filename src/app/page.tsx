import styles from "./page.module.css";
import Link from "next/link";

const reviews = [
  {
    name: "Marco T.",
    location: "Messina",
    stars: 5,
    text: "Il pesce è freschissimo e la presentazione è impeccabile. Un'esperienza unica nel suo genere — torneremo sicuramente.",
    date: "Giugno 2025",
  },
  {
    name: "Alessia R.",
    location: "Palermo",
    stars: 5,
    text: "Atmosfera intima e raffinata, personale gentilissimo. Il risotto ai frutti di mare era semplicemente straordinario.",
    date: "Maggio 2025",
  },
  {
    name: "Luca M.",
    location: "Catania",
    stars: 5,
    text: "Una delle migliori cene che abbia mai fatto in Sicilia. Ingredienti locali, cucina creativa, cantina d'eccellenza.",
    date: "Aprile 2025",
  },
];

const menuHighlights = [
  { name: "Crudo di Ricciola", desc: "Ponzu agli agrumi, jalapeño, micro erbe aromatiche", price: "€12" },
  { name: "Polpo alla Brace", desc: "Salsa romesco, patate novelle, limone bruciato", price: "€16" },
  { name: "Risotto allo Scoglio", desc: "Gamberi, cozze, vongole, bisque di crostacei", price: "€22" },
];

export default function Home() {
  return (
    <div className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <p className={`${styles.heroEyebrow} animate-fade-in`}>Ristorante · Messina, Sicilia</p>
          <h1 className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Una Sinfonia del Mare
          </h1>
          <div className="gold-divider" style={{ margin: "1.5rem auto", animationDelay: "0.2s" }} />
          <p className="animate-fade-in" style={{ animationDelay: "0.25s" }}>
            Ingredienti locali, cucina d'autore e un'atmosfera che riporta all'essenza del Mediterraneo.
          </p>
          <div className={`${styles.heroActions} animate-fade-in`} style={{ animationDelay: "0.4s" }}>
            <Link href="/reservations" className="btn btn-primary">
              Prenota un Tavolo
            </Link>
            <Link href="/menu" className="btn btn-outline">
              Esplora il Menu
            </Link>
          </div>
        </div>
        <div className={styles.heroScroll} aria-hidden="true">
          <span className={styles.scrollLine} />
        </div>
      </section>

      {/* ── Story Section ─────────────────────────────────── */}
      <section className={styles.feature}>
        <div className={styles.container}>
          <div className={styles.featureGrid}>
            <div className={styles.featureText}>
              <p className={styles.eyebrow}>La Nostra Storia</p>
              <h2>Sostenibile per Natura, Artigianale per Scelta</h2>
              <div className="gold-divider" style={{ margin: "1.5rem 0" }} />
              <p>
                Da Mari &amp; Muddichi, crediamo che i sapori più autentici nascano dagli ingredienti più freschi.
                I nostri stretti rapporti con i pescatori locali del porto di Messina garantiscono che ogni piatto
                serva la migliore qualità stagionale — rispettando il lavoro della cucina e i doni del mare.
              </p>
              <p style={{ marginTop: "1.2rem" }}>
                Ogni sera, la nostra cucina trasforma il pescato del giorno in esperienze gastronomiche curate,
                abbinate a una selezione di vini siciliani e naturali.
              </p>
            </div>
            <div className={styles.featureImageContainer}>
              <div className={`${styles.glassCard} glass`}>
                <div className={styles.cardContent}>
                  <p className={styles.cardEyebrow}>Ogni giorno</p>
                  <h3>Il Pescato del Giorno</h3>
                  <p>Scopri la nostra selezione rotante di pesce stagionale, preparato al momento.</p>
                  <Link href="/menu" className={styles.cardLink}>
                    Vedi il Menu →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Menu Highlights ───────────────────────────────── */}
      <section className={styles.highlights}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Dal Menu</p>
            <h2>Piatti in Evidenza</h2>
            <div className="gold-divider" />
          </div>
          <div className={styles.highlightsGrid}>
            {menuHighlights.map((item, i) => (
              <div key={i} className={styles.highlightCard}>
                <div className={styles.highlightInner}>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                  <span className={`${styles.highlightPrice} num`}>{item.price}</span>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.highlightsAction}>
            <Link href="/menu" className="btn btn-outline">
              Menu Completo
            </Link>
          </div>
        </div>
      </section>

      {/* ── Reviews ───────────────────────────────────────── */}
      <section className={styles.reviews}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Le Vostre Parole</p>
            <h2>Recensioni degli Ospiti</h2>
            <div className="gold-divider" />
            <p className={styles.sectionSubtitle}>
              Valutazione media <strong className="num">4.6</strong> / 5 · Google &amp; TripAdvisor
            </p>
          </div>
          <div className={styles.reviewsGrid}>
            {reviews.map((r, i) => (
              <article key={i} className={`${styles.reviewCard} glass`}>
                <div className={styles.reviewTop}>
                  <span className="stars">{"★".repeat(r.stars)}</span>
                  <time className={styles.reviewDate}>{r.date}</time>
                </div>
                <blockquote className={styles.reviewText}>"{r.text}"</blockquote>
                <footer className={styles.reviewAuthor}>
                  — {r.name}, <em>{r.location}</em>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Location & Contact ────────────────────────────── */}
      <section className={styles.location}>
        <div className={styles.container}>
          <div className={styles.locationGrid}>
            <div className={styles.locationInfo}>
              <p className={styles.eyebrow}>Dove Siamo</p>
              <h2>Vieni a Trovarci</h2>
              <div className="gold-divider" style={{ margin: "1.5rem 0" }} />
              <address className={styles.address}>
                <p>📍 Via del Porto, 14<br />98122 Messina (ME), Sicilia, Italia</p>
                <p style={{ marginTop: "1rem" }}>📞 <a href="tel:+390901234567">+39 090 123 4567</a></p>
                <p style={{ marginTop: "0.5rem" }}>✉️ <a href="mailto:info@marimuddichi.it">info@marimuddichi.it</a></p>
              </address>
              <div className={styles.hours}>
                <h4>Orari</h4>
                <p>Martedì – Domenica: 19:00 – 23:00</p>
                <p>Lunedì: Chiuso</p>
                <p style={{ marginTop: "0.5rem", fontSize: "0.9rem", color: "var(--color-secondary)" }}>
                  Consigliamo la prenotazione
                </p>
              </div>
            </div>
            <div className={styles.locationCta}>
              <div className={`${styles.ctaCard} glass-dark`}>
                <h3>Pronto a Prenotare?</h3>
                <p>Riserva il tuo tavolo e goditi una serata indimenticabile sul lungomare di Messina.</p>
                <Link href="/reservations" className="btn btn-primary" style={{ marginTop: "1.5rem" }}>
                  Prenota Ora
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Experience CTA ────────────────────────────────── */}
      <section className={styles.experience}>
        <div className={styles.experienceOverlay} />
        <div className={styles.container}>
          <div className={styles.experienceContent}>
            <h2>Un'Esperienza Indimenticabile</h2>
            <div className="gold-divider" />
            <p>
              Unisciti a noi per una serata di sapori raffinati in un'atmosfera che ti trasporta direttamente sulla costa.
            </p>
            <Link href="/reservations" className="btn btn-primary">
              Prenota la Tua Esperienza
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
