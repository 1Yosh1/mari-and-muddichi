import styles from "./Menu.module.css";
import Link from "next/link";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  unit?: string;
  badge?: string;
}

interface MenuSection {
  category: string;
  subtitle: string;
  items: MenuItem[];
}

const menuSections: MenuSection[] = [
  {
    category: "Crudi & Raw Bar",
    subtitle: "Freschi dall'Oceano",
    items: [
      {
        name: "Ostriche del Tirreno",
        description: "Servite con mignonette allo scalogno, limone e rafano grattugiato",
        price: "€14",
        unit: "/ 6 pezzi",
      },
      {
        name: "Crudo di Tonno Rosso",
        description: "Avocado, sesamo tostato, salsa ponzu allo zenzero, wonton croccante",
        price: "€10",
      },
      {
        name: "Crudo di Ricciola",
        description: "Citrus ponzu, jalapeño, micro erbe aromatiche di stagione",
        price: "€12",
      },
    ],
  },
  {
    category: "Antipasti",
    subtitle: "Per Iniziare",
    items: [
      {
        name: "Polpo alla Brace",
        description: "Salsa romesco artigianale, patate novelle, limone bruciato",
        price: "€16",
      },
      {
        name: "Calamaro Fritto",
        description: "Maionese al limone candito, marinara fatta in casa, peperoni dolci",
        price: "€11",
      },
      {
        name: "Bisque di Aragosta",
        description: "Aragosta in burro nocciola, erba cipollina, crème fraîche",
        price: "€14",
      },
    ],
  },
  {
    category: "Primi Piatti",
    subtitle: "I Sapori del Mediterraneo",
    items: [
      {
        name: "Risotto allo Scoglio",
        description: "Gamberi, cozze, vongole e lupini in bisque di crostacei al burro",
        price: "€22",
      },
      {
        name: "Linguine al Nero di Seppia",
        description: "Vongole, cozze, gamberi, brodo di pomodoro piccante e basilico",
        price: "€18",
      },
      {
        name: "Degustazione Mare",
        description: "Assaggio del giorno — quattro portate abbinate dallo chef",
        price: "€20",
        badge: "Chef's Choice",
      },
    ],
  },
  {
    category: "Secondi",
    subtitle: "Il Cuore del Menu",
    items: [
      {
        name: "Capesante Scottate in Padella",
        description: "Purée di cavolfiore, burro nocciola e capperi, asparagi di stagione",
        price: "€28",
      },
      {
        name: "Rombo Chiodato al Vapore",
        description: "Finocchi arrosto, beurre blanc agli agrumi, quinoa alle erbe",
        price: "€32",
      },
      {
        name: "Branzino al Forno Intero",
        description: "Crosta di erbe mediterranee, pomodorini scottati, olio EVO siciliano",
        price: "€36",
        badge: "Specialità",
      },
    ],
  },
];

export const metadata = {
  title: "Menu | Mari & Muddichi · Messina",
  description:
    "Esplora il nostro menu gourmet con pesce fresco del Mediterraneo, crudi, antipasti, primi e secondi di mare — Mari & Muddichi, Messina.",
};

export default function MenuPage() {
  return (
    <div className={styles.page}>

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerOverlay} />
        <div className={styles.headerContent}>
          <p className={`${styles.eyebrow} animate-fade-in`}>Ristorante · Messina, Sicilia</p>
          <h1 className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Il Nostro Menu
          </h1>
          <div className="gold-divider animate-fade-in" style={{ animationDelay: "0.2s" }} />
          <p className="animate-fade-in" style={{ animationDelay: "0.25s" }}>
            Sapori curati del mare, stagionali e locali.
          </p>
        </div>
      </div>

      {/* Menu Note */}
      <div className={styles.menuNote}>
        <div className={styles.noteContainer}>
          <p>
            I prezzi sono indicati per porzione e possono variare in base alla disponibilità stagionale.
            Allergeni disponibili su richiesta — <Link href="/reservations">contattaci</Link> per menu personalizzati.
          </p>
        </div>
      </div>

      {/* Sections */}
      <div className={styles.container}>
        <div className={styles.menuWrapper}>
          {menuSections.map((section, index) => (
            <div key={index} className={styles.menuCategory}>
              <div className={styles.categoryHeader}>
                <p className={styles.categorySubtitle}>{section.subtitle}</p>
                <h2>{section.category}</h2>
                <div className="gold-divider" style={{ margin: "1rem 0" }} />
              </div>
              <div className={styles.itemsGrid}>
                {section.items.map((item, itemIndex) => (
                  <article key={itemIndex} className={styles.menuItem}>
                    <div className={styles.itemHeader}>
                      <div className={styles.itemTitleRow}>
                        <h3>{item.name}</h3>
                        {item.badge && (
                          <span className={styles.badge}>{item.badge}</span>
                        )}
                      </div>
                      <span className={`${styles.price} num`}>
                        {item.price}
                        {item.unit && (
                          <span className={styles.priceUnit}>{item.unit}</span>
                        )}
                      </span>
                    </div>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className={styles.menuCta}>
        <div className={styles.ctaInner}>
          <h3>Pronto a Sederti a Tavola?</h3>
          <p>Riserva il tuo posto e lasciati sorprendere dalla cucina di Mari &amp; Muddichi.</p>
          <Link href="/reservations" className="btn btn-primary" style={{ marginTop: "1.5rem" }}>
            Prenota Ora
          </Link>
        </div>
      </div>

    </div>
  );
}
