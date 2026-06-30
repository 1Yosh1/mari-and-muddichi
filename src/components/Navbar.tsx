'use client';

import Link from "next/link";
import styles from "./Navbar.module.css";

import { LogoMark } from "./LogoMark";
import DeliveryDropdown from "./DeliveryDropdown";
import { useLanguage, type Language } from "./LanguageContext";

// ── Translations ───────────────────────────────────────────────────────────────
const labels: Record<string, Record<Language, string>> = {
  menu:     { it: 'Menù',        en: 'Menu',     es: 'Menú',     de: 'Speisekarte' },
  book:     { it: 'Prenota',     en: 'Book',     es: 'Reservar', de: 'Buchen'      },
  delivery: { it: 'Delivery',    en: 'Delivery', es: 'Entrega',  de: 'Lieferung'   },
  shop:     { it: 'Shop',        en: 'Shop',     es: 'Tienda',   de: 'Shop'        },
};

// Cycle order: IT → EN → ES → DE → IT …
const LANG_CYCLE: Language[] = ['it', 'en', 'es', 'de'];

export default function Navbar() {
  const { language, setLanguage } = useLanguage();

  const nextLang = () => {
    const idx = LANG_CYCLE.indexOf(language);
    const next = LANG_CYCLE[(idx + 1) % LANG_CYCLE.length];
    setLanguage(next);
  };

  return (
    <header className={`${styles.header} glass-dark`}>
      <div className={styles.container}>
        {/* Logo / Brand */}
        <div className={styles.logo}>
          <Link href="/" className={styles.logoLink} aria-label="Mari & Muddichi — Homepage">
            {/* TODO: Replace LogoMark with <img src='/logo.png'> when Luca sends the logo */}
            <LogoMark style={{ width: 45, height: 'auto', color: 'var(--color-white)' }} />
            <span className={styles.logoText}>
              Mari <em>&amp;</em> Muddichi
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav className={styles.nav} aria-label="Navigation principale">
          <Link href="/menu" className={styles.navLink}>
            <span>{labels.menu[language]}</span>
          </Link>
          <Link href="/reservations" className={styles.navLink}>
            <span>{labels.book[language]}</span>
          </Link>
          <DeliveryDropdown
            trigger={
              <div className={`${styles.navLink} ${styles.navCta}`} style={{ cursor: 'pointer' }}>
                <span>{labels.delivery[language]}</span>
              </div>
            }
          />
          <Link href="/shop" className={styles.navLink}>
            <span>{labels.shop[language]}</span>
          </Link>

          {/* Language toggle: cycles IT → EN → ES → DE */}
          <button
            className={styles.langBtn}
            onClick={nextLang}
            aria-label={`Cambia lingua — attuale: ${language.toUpperCase()}`}
            title={`Language: ${language.toUpperCase()}`}
          >
            <span className={styles.langGlobe} aria-hidden="true">🌐</span>
            <span className={styles.langCode}>{language.toUpperCase()}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
