import styles from "./Menu.module.css";

function TartareIllustration() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Abstract fish/tartare shape in dark navy */}
      <path d="M 8 32 C 8 16, 56 16, 56 32 C 56 48, 8 48, 8 32 Z" fill="var(--color-primary)" opacity="0.9" />
      <circle cx="22" cy="32" r="4" fill="var(--color-secondary)" />
      <circle cx="34" cy="32" r="4" fill="var(--color-secondary)" />
      <circle cx="46" cy="32" r="4" fill="var(--color-secondary)" />
      {/* Decorative lines */}
      <path d="M 16 46 Q 32 58 48 46" stroke="var(--color-primary)" strokeWidth="2" fill="none" />
    </svg>
  );
}

function InsalateIllustration() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Abstract leaf shape in dark navy */}
      <path d="M 32 4 C 50 4, 60 20, 60 36 C 60 52, 44 60, 32 60 C 20 60, 4 52, 4 36 C 4 20, 14 4, 32 4 Z" fill="var(--color-primary)" opacity="0.9" />
      <path d="M 32 10 L 32 54" stroke="var(--color-secondary)" strokeWidth="3" strokeLinecap="round" />
      <path d="M 32 32 L 44 20" stroke="var(--color-secondary)" strokeWidth="3" strokeLinecap="round" />
      <path d="M 32 42 L 20 30" stroke="var(--color-secondary)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

interface MenuItem {
  name: string;
  nameEn?: string;
  description: string;
  descriptionEn?: string;
  price: string;
  badge?: string;
  note?: string;
}

interface MenuSection {
  category: string;
  categoryEn: string;
  subtitle?: string;
  subtitleEn?: string;
  items: MenuItem[];
}

const lightSections: MenuSection[] = [
  {
    category: "Tartare",
    categoryEn: "Tartare",
    subtitle: "Le nostre tartare sono preparate artigianalmente e integrate da una selezione di prodotti di alta qualità",
    subtitleEn: "Our tartares are artisanally prepared with a selection of premium local products",
    items: [
      {
        name: "Tonno",
        nameEn: "Tuna",
        description: "tartare al coltello di tonno rosso*, crema di pistacchio, ricotta di pecora fresca",
        descriptionEn: "hand-cut red tuna tartare, pistachio cream, fresh sheep ricotta",
        price: "€11",
        note: "(+€1,50 gambero rosso*)",
      },
      {
        name: "Spade",
        nameEn: "Swordfish",
        description: "tartare al coltello di pesce spada* locale, burrata, olio, pomodori secchi e pinoli tostati",
        descriptionEn: "hand-cut local swordfish tartare, burrata, olive oil, sun-dried tomatoes and toasted pine nuts",
        price: "€12",
      },
      {
        name: "Gambero",
        nameEn: "Prawn",
        description: "tartare al coltello di gambero*, burrata, crema e granella di pistacchio, olio evo e basilico fresco",
        descriptionEn: "hand-cut prawn tartare, burrata, pistachio cream and crumble, extra virgin olive oil and fresh basil",
        price: "€12",
        note: "(+€1,50 gambero rosso*)",
      },
      {
        name: "Mare",
        nameEn: "Sea Trio",
        description: "tris di tartare* del giorno, salmone affumicato, burrata, pomodori freschi marinati al basilico e crostini caldi di pane aromatizzato",
        descriptionEn: "trio of daily tartares, smoked salmon, burrata, fresh tomatoes marinated in basil and warm spiced bread crostini",
        price: "€20",
        badge: "Da Condividere",
      },
    ],
  },
  {
    category: "Insalate",
    categoryEn: "Salads",
    subtitle: "Servite con una base di rucola e scarola",
    subtitleEn: "Served on a bed of rocket and escarole",
    items: [
      {
        name: "Gambero",
        nameEn: "Prawn",
        description: "gambero* alla piastra, ricotta fresca, pomodorini e pinoli tostati",
        descriptionEn: "griddled prawn, fresh ricotta, cherry tomatoes and toasted pine nuts",
        price: "€14",
      },
      {
        name: "Salmone",
        nameEn: "Salmon",
        description: "carpaccio di salmone affumicato, crema acciughe, arancia fresca e petali di mandorle tostate",
        descriptionEn: "smoked salmon carpaccio, anchovy cream, fresh orange and toasted almond petals",
        price: "€13",
      },
      {
        name: "Tonno",
        nameEn: "Tuna",
        description: "tartare di tonno rosso*, capperi, burrata e scorzette di limone",
        descriptionEn: "red tuna tartare, capers, burrata and lemon zest",
        price: "€13",
      },
      {
        name: "Nicoise",
        nameEn: "Nicoise",
        description: "acciughe, pomodorini, tonno e mix di pesce",
        descriptionEn: "anchovies, cherry tomatoes, tuna and mixed fish",
        price: "€9",
      },
    ],
  },
];

const darkSections: MenuSection[] = [
  {
    category: "Crudo di Pesce",
    categoryEn: "Raw Fish",
    items: [
      {
        name: "Tonno",
        nameEn: "Tuna",
        description: "tartare di tonno* condita con olio al limone, burrata, scarola, scorzette di limone, capperi e cipolla caramellata",
        descriptionEn: "tuna tartare with lemon oil, burrata, escarole, lemon zest, capers and caramelised onion",
        price: "13,50",
      },
      {
        name: "Spade",
        nameEn: "Swordfish",
        description: "tartare di pesce spada* condita con olio all'arancia homemade, burrata, scarola, crema e granella di pistacchio",
        descriptionEn: "swordfish tartare with house-made orange oil, burrata, escarole, pistachio cream and crumble",
        price: "14,50",
        note: "(+1,50 gambero rosso*)",
      },
      {
        name: "Gambero",
        nameEn: "Prawn",
        description: "tartare di gambero* condita con olio all'arancia homemade, burrata, scarola, crema di pistacchio e granella",
        descriptionEn: "prawn tartare with house-made orange oil, burrata, escarole, pistachio cream and crumble",
        price: "14,50",
        note: "(+1,50 gambero rosso*)",
      },
      {
        name: "Pesce Spada",
        nameEn: "Swordfish",
        description: "tartare di pesce spada* locale condita con olio di agrumi fresco, capuliata homemade, tuna, scarola e pinoli tostati",
        descriptionEn: "local swordfish tartare with fresh citrus oil, house capuliata, tuna, escarole and toasted pine nuts",
        price: "14,50",
      },
      {
        name: "Agugliette",
        nameEn: "Needlefish",
        description: "carpaccio di salmone affumicato, ricotta al limone, scarola, grani di pepe rosa e petali di mandorle",
        descriptionEn: "smoked salmon carpaccio, lemon ricotta, escarole, pink peppercorns and almond petals",
        price: "12",
      },
    ],
  },
  {
    category: "Pesce alla Piastra",
    categoryEn: "Grilled Fish",
    items: [
      {
        name: "Tonno",
        nameEn: "Tuna",
        description: "trancio di tonno** alla piastra condito con origano fresco, maionese, capperi e cipolla caramellata",
        descriptionEn: "griddled tuna steak with fresh oregano, mayonnaise, capers and caramelised onion",
        price: "13,50",
      },
      {
        name: "Gambero",
        nameEn: "Prawn",
        description: "gambero* alla piastra, sale e mix di pepe, provolone affumicato, scarola, cipolla croccante e salsa al wasabi/cole",
        descriptionEn: "griddled prawn, salt and pepper mix, smoked provolone, escarole, crispy onion and wasabi/coleslaw sauce",
        price: "14",
      },
      {
        name: "Pesce Spada",
        nameEn: "Swordfish",
        description: "bianco di pesce spada* locale alla piastra, ricotta al limone, scorzette di pomodoro homemade, basilico e pinoli tostati",
        descriptionEn: "local swordfish fillet on the grill, lemon ricotta, house tomato zest, basil and toasted pine nuts",
        price: "13,50",
      },
      {
        name: "Agugliette",
        nameEn: "Needlefish",
        description: "trancio di pesce spada* locale alla piastra, smorso e affumicato, pesto di pistacchio e mandorle tostate",
        descriptionEn: "local swordfish steak, marinated and smoked, pistachio pesto and toasted almonds",
        price: "14",
      },
    ],
  },
  {
    category: "Carne",
    categoryEn: "Meat & Panini",
    items: [
      {
        name: "Hamburger",
        nameEn: "Burger",
        description: "burger di scottona 150g, provola affumicata, iceberg, capuliata homemade, salsa burger e cipolla caramellata",
        descriptionEn: "150g Chianina beef burger, smoked provola, iceberg, house capuliata, burger sauce and caramelised onion",
        price: "12",
      },
      {
        name: "Braciale",
        nameEn: "Veal Cutlet",
        description: "braciole di vitello alla piastra, buna, scarola, pomodori secchi e granella di pistacchio",
        descriptionEn: "griddled veal cutlet, bun, escarole, sun-dried tomatoes and pistachio crumble",
        price: "11",
      },
      {
        name: "Mortadella",
        nameEn: "Mortadella",
        description: "mortadella di pistacchio tagliata a mano, crema di pistacchio, scarola, burrata e cipolla caramellata",
        descriptionEn: "hand-sliced pistachio mortadella, pistachio cream, escarole, burrata and caramelised onion",
        price: "11",
      },
      {
        name: "Vegetariano",
        nameEn: "Vegetarian",
        description: "capuliata di pomodoro homemade, burrata, pomodorini marinati all'olio e basilico, cipolla rosa caramellata",
        descriptionEn: "house tomato capuliata, burrata, tomatoes marinated in oil and basil, caramelised pink onion",
        price: "10",
        badge: "Veggie",
      },
      {
        name: "Vegano",
        nameEn: "Vegan",
        description: "salsa al wasabi/cole, scarola, pomodori secchi, pinoli tostati, cipolla rosa caramellata",
        descriptionEn: "wasabi/coleslaw sauce, escarole, sun-dried tomatoes, toasted pine nuts, caramelised pink onion",
        price: "9",
        badge: "Vegan",
      },
    ],
  },
];

const breadOptions = [
  { it: "Pane senza glutine", en: "Gluten-free bread", price: "+1,50" },
  { it: "Pane al Riso Venere", en: "Black Venere rice bread", price: "+1,00" },
  { it: "Pane alla Curcuma", en: "Turmeric bread", price: "+1,00" },
];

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

      {/* Light Sections: Tartare & Insalate */}
      <div className={styles.lightBlock}>
        <div className={styles.lightGrid}>
          {lightSections.map((section, si) => (
            <div key={si} className={`${styles.lightSection} ${si === 1 ? styles.lightSectionAlt : ''}`}>
              <div className={styles.sectionHeader}>
                <div className={styles.illustrationWrapper}>
                  {section.category === "Tartare" ? <TartareIllustration /> : <InsalateIllustration />}
                </div>
                <h2>{section.category}</h2>
                {section.subtitle && (
                  <p className={styles.sectionNote}>
                    {section.subtitle}
                    <br />
                    <em>{section.subtitleEn}</em>
                  </p>
                )}
                <div className="gold-divider" style={{ margin: "1rem auto" }} />
              </div>
              <div className={styles.itemsList}>
                {section.items.map((item, ii) => (
                  <article key={ii} className={styles.menuItem}>
                    <div className={styles.itemRow}>
                      <div className={styles.itemLeft}>
                        <h3>
                          {item.name}
                          {item.nameEn && item.nameEn !== item.name && (
                            <span className={styles.itemNameEn}> / {item.nameEn}</span>
                          )}
                          {item.badge && (
                            <span className={styles.badge}>{item.badge}</span>
                          )}
                        </h3>
                        <p className={styles.itemDesc}>{item.description}</p>
                        <p className={styles.itemDescEn}>{item.descriptionEn}</p>
                        {item.note && <p className={styles.itemNote}>{item.note}</p>}
                      </div>
                      <span className={`${styles.price} num`}>{item.price}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dark Panini Block */}
      <div className={styles.darkBlock}>
        <div className={styles.darkBlockHeader}>
          <span className={styles.scriptTitle}>Panini</span>
          <p className={styles.darkBlockSub}>
            Scegli il tuo pane · <em>Choose your bread</em>
          </p>
        </div>

        <div className={styles.darkGrid}>
          {darkSections.map((section, si) => (
            <div key={si} className={styles.darkSection}>
              <div className={styles.darkSectionHeader}>
                <h2>{section.category}</h2>
                <p className={styles.darkCategoryEn}>{section.categoryEn}</p>
                <div className={styles.darkDivider} />
              </div>
              <div className={styles.darkItemsList}>
                {section.items.map((item, ii) => (
                  <article key={ii} className={styles.darkMenuItem}>
                    <div className={styles.itemRow}>
                      <div className={styles.itemLeft}>
                        <h3 className={styles.darkItemName}>
                          {item.name}
                          {item.nameEn && item.nameEn !== item.name && (
                            <span className={styles.darkItemNameEn}> / {item.nameEn}</span>
                          )}
                          {item.badge && (
                            <span className={styles.darkBadge}>{item.badge}</span>
                          )}
                        </h3>
                        <p className={styles.darkItemDesc}>{item.description}</p>
                        <p className={styles.darkItemDescEn}>{item.descriptionEn}</p>
                        {item.note && <p className={styles.darkItemNote}>{item.note}</p>}
                      </div>
                      <span className={`${styles.darkPrice} num`}>{item.price}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bread Options */}
        <div className={styles.breadNote}>
          {breadOptions.map((b, i) => (
            <span key={i} className={styles.breadOption}>
              <strong>{b.it}</strong> <em>/ {b.en}</em> <span className="num">{b.price}</span>
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className={styles.menuCta}>
        <div className={styles.ctaInner}>
          <h3>Pronto a Ordinare?</h3>
          <p className={styles.ctaSubEn}>Ready to Order?</p>
          <p>Ordina a domicilio e lasciati sorprendere dai sapori di Mari &amp; Muddichi.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: "1.5rem", flexWrap: 'wrap' }}>
            <a href="https://glovoapp.com/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Glovo
            </a>
            <a href="https://www.justeat.it/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Just Eat
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}
