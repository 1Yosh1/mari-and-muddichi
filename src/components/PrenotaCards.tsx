'use client';

import Link from 'next/link';
import styles from './PrenotaCards.module.css';

const cards = [
  {
    emoji: '🍽️',
    title: 'Prenota un Tavolo',
    titleEn: 'Book a Table',
    subtitle: 'Riserva il tuo posto al nostro ristorante',
    ctaLabel: 'Prenota Ora',
    href: '/reservations',
    external: false,
    variant: 'navy',
  },
  {
    emoji: '🛵',
    title: 'Ordina su Glovo',
    titleEn: 'Order on Glovo',
    subtitle: 'Consegna rapida a domicilio',
    ctaLabel: 'Apri Glovo',
    href: 'https://glovoapp.com/',
    external: true,
    variant: 'glovo',
  },
  {
    emoji: '🍕',
    title: 'Ordina su Just Eat',
    titleEn: 'Order on Just Eat',
    subtitle: 'Ordina online in pochi click',
    ctaLabel: 'Apri Just Eat',
    href: 'https://www.justeat.it/',
    external: true,
    variant: 'justeat',
  },
] as const;

export default function PrenotaCards() {
  return (
    <div className={styles.grid}>
      {cards.map((card) => {
        const className = `${styles.card} ${styles[`card--${card.variant}`]}`;
        const inner = (
          <>
            <span className={styles.icon} aria-hidden="true">
              {card.emoji}
            </span>
            <div className={styles.body}>
              <h3 className={styles.title}>{card.title}</h3>
              <p className={styles.titleEn}>{card.titleEn}</p>
              <p className={styles.subtitle}>{card.subtitle}</p>
            </div>
            <span className={`${styles.cta} btn`}>{card.ctaLabel}</span>
          </>
        );

        if (card.external) {
          return (
            <a
              key={card.title}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className={className}
            >
              {inner}
            </a>
          );
        }

        return (
          <Link key={card.title} href={card.href} className={className}>
            {inner}
          </Link>
        );
      })}
    </div>
  );
}
