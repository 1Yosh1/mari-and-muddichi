import styles from "./page.module.css";
import Link from "next/link";
import DeliveryDropdown from "@/components/DeliveryDropdown";

const reviews = [
  {
    name: "Marco T.",
    location: "Messina",
    stars: 5,
    text: "Miglior panino di pesce mai mangiato! La tartare di tonno con burrata e crema di pistacchio è un'esplosione di sapore. Ingredienti freschissimi e personale fantastico.",
    date: "Ottobre 2025",
  },
  {
    name: "Alessia R.",
    location: "Palermo",
    stars: 5,
    text: "Atmosfera accogliente e personale super gentile. Le tartare sono spettacolari — la crema di pistacchio dà un tocco magico. Lo consiglio vivamente a tutti!",
    date: "Settembre 2025",
  },
  {
    name: "Luca M.",
    location: "Catania",
    stars: 5,
    text: "Street food gourmet di altissimo livello. Qualità del pesce eccezionale, presentazioni stupende e un'atmosfera vibrante nel cuore di Messina. Da tornare!",
    date: "Agosto 2025",
  },
];

const menuHighlights = [
  {
    name: "Tonno",
    nameEn: "Tuna Tartare",
    desc: "Tartare al coltello di tonno rosso*, crema di pistacchio, ricotta di pecora fresca",
    descEn: "Hand-cut red tuna tartare, pistachio cream, fresh sheep ricotta",
    price: "€11",
    section: "Tartare",
  },
  {
    name: "Gambero",
    nameEn: "Prawn Panino",
    desc: "Gambero* alla piastra, sale e mix di pepe, provolone affumicato, scarola, cipolla croccante",
    descEn: "Griddled prawn, smoked provolone, escarole, crispy onion, wasabi sauce",
    price: "€14",
    section: "Pesce alla Piastra",
  },
  {
    name: "Mortadella",
    nameEn: "Mortadella Panino",
    desc: "Mortadella di pistacchio tagliata a mano, crema di pistacchio, scarola, burrata e cipolla caramellata",
    descEn: "Hand-sliced pistachio mortadella, pistachio cream, escarole, burrata and caramelised onion",
    price: "€11",
    section: "Carne",
  },
];


export default function Home() {
  return (
    <div className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <p className={`${styles.heroEyebrow} animate-fade-in`}>Street Food Gourmet · Messina</p>
          <h1 className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Il Mare nel Panino
          </h1>
          <div className="gold-divider" style={{ margin: "1.5rem auto", animationDelay: "0.2s" }} />
          <p className="animate-fade-in" style={{ animationDelay: "0.25s" }}>
            Tartare di pesce freschissimo, ingredienti artigianali e l&apos;autentica atmosfera del Mediterraneo.
          </p>
          <div className={`${styles.heroActions} animate-fade-in`} style={{ animationDelay: "0.4s" }}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <DeliveryDropdown 
                trigger={
                  <div className="btn btn-primary" style={{ cursor: 'pointer' }}>
                    Ordina a Domicilio
                  </div>
                }
              />
              <Link href="/reservations" className="btn btn-outline">
                Prenota un Tavolo
              </Link>
            </div>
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
              <p className={styles.eyebrow}>La Nostra Filosofia</p>
              <h2>Street Food Gourmet a Messina</h2>
              <div className="gold-divider" style={{ margin: "1.5rem 0" }} />
              <p>
                Da Mari &amp; Muddichi, crediamo che lo street food possa essere un&apos;esperienza gourmet.
                Uniamo il pescato freschissimo dello Stretto di Messina con ingredienti ricercati come la burrata pugliese,
                la crema di pistacchio artigianale e pani fragranti sfornati ogni giorno.
              </p>
              <p style={{ marginTop: "1.2rem" }}>
                Che sia una spettacolare tartare di tonno o un generoso panino di mare, 
                ogni boccone è studiato per esaltare i sapori della nostra terra e del nostro mare.
              </p>
            </div>
            <div className={styles.featureImageContainer}>
              <div className={`${styles.glassCard} glass`}>
                <div className={styles.cardContent}>
                  <p className={styles.cardEyebrow}>Street Food</p>
                  <h3>I Nostri Panini di Mare</h3>
                  <p>Scopri le combinazioni uniche: tonno, ricciola, polpo e salse artigianali.</p>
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
                  <span className={styles.highlightSection}>{item.section}</span>
                  <h3>
                    {item.name}
                    <span className={styles.highlightNameEn}> · {item.nameEn}</span>
                  </h3>
                  <p>{item.desc}</p>
                  <p className={styles.highlightDescEn}>{item.descEn}</p>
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
                <blockquote className={styles.reviewText}>&quot;{r.text}&quot;</blockquote>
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
                  Disponibile per il delivery
                </p>
              </div>
            </div>
            <div className={styles.locationCta}>
              <div className={`${styles.ctaCard} glass-dark`}>
                <h3>Voglia di Mare a Casa?</h3>
                <p>Ordina comodamente a domicilio e gusta le nostre specialità ovunque tu sia.</p>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                  <DeliveryDropdown 
                    trigger={
                      <div className="btn btn-primary" style={{ cursor: 'pointer' }}>
                        Ordina a Domicilio
                      </div>
                    }
                  />
                </div>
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
            <h2>Pronti ad Assaggiare?</h2>
            <div className="gold-divider" />
            <p>
              Vieni a trovarci a Messina o ordina comodamente a casa per un panino gourmet che ti cambierà la giornata.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <DeliveryDropdown 
                trigger={
                  <div className="btn btn-primary" style={{ cursor: 'pointer' }}>
                    Ordina a Domicilio
                  </div>
                }
              />
              <Link href="/reservations" className="btn btn-outline" style={{ color: 'var(--color-primary)', borderColor: 'var(--color-primary)' }}>
                Prenota un Tavolo
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
