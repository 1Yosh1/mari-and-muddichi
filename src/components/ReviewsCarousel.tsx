'use client';

import { useRef, useState, useCallback } from 'react';
import styles from './ReviewsCarousel.module.css';

interface Review {
  name: string;
  location: string;
  stars: number;
  text: string;
  date: string;
}

interface ReviewsCarouselProps {
  reviews: Review[];
}

export default function ReviewsCarousel({ reviews }: ReviewsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement;
    if (!card) return;
    // Center the card within the track
    const trackWidth = track.clientWidth;
    const cardLeft = card.offsetLeft;
    const cardWidth = card.clientWidth;
    track.scrollTo({
      left: cardLeft - (trackWidth - cardWidth) / 2,
      behavior: 'smooth',
    });
    setActiveIndex(index);
  }, []);

  const handlePrev = () => {
    const next = Math.max(0, activeIndex - 1);
    scrollToIndex(next);
  };

  const handleNext = () => {
    const next = Math.min(reviews.length - 1, activeIndex + 1);
    scrollToIndex(next);
  };

  /** Keep activeIndex in sync when user swipes manually */
  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const cardCenter = el.offsetLeft + el.clientWidth / 2;
      const dist = Math.abs(trackCenter - cardCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });
    setActiveIndex(closest);
  }, []);

  return (
    <div className={styles.carouselWrapper}>
      {/* Navigation arrows */}
      <button
        className={`${styles.arrow} ${styles.arrowPrev}`}
        onClick={handlePrev}
        aria-label="Recensione precedente"
        disabled={activeIndex === 0}
      >
        ‹
      </button>

      <div
        className={styles.track}
        ref={trackRef}
        onScroll={handleScroll}
      >
        {reviews.map((r, i) => (
          <article
            key={i}
            className={`${styles.card} glass`}
            aria-label={`Recensione di ${r.name}`}
          >
            <div className={styles.cardTop}>
              <span className={`${styles.stars} stars`}>
                {'★'.repeat(r.stars)}
              </span>
              <time className={styles.date}>{r.date}</time>
            </div>
            <blockquote className={styles.text}>
              &ldquo;{r.text}&rdquo;
            </blockquote>
            <footer className={styles.author}>
              — {r.name}, <em>{r.location}</em>
            </footer>
          </article>
        ))}
      </div>

      <button
        className={`${styles.arrow} ${styles.arrowNext}`}
        onClick={handleNext}
        aria-label="Recensione successiva"
        disabled={activeIndex === reviews.length - 1}
      >
        ›
      </button>

      {/* Dot indicators */}
      <div className={styles.dots} role="tablist" aria-label="Seleziona recensione">
        {reviews.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === activeIndex}
            aria-label={`Recensione ${i + 1}`}
            className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ''}`}
            onClick={() => scrollToIndex(i)}
          />
        ))}
      </div>

      {/* CTA: Leave a review */}
      <div className={styles.ctaRow}>
        <a
          href="https://search.google.com/local/writereview?placeid=PLACE_ID_HERE"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.ctaBtn}
        >
          <span className={styles.ctaStars}>⭐⭐⭐⭐⭐</span>
          <span className={styles.ctaLabel}>Recensisci su Google</span>
        </a>
        <a
          href="https://www.tripadvisor.it/UserReviewEdit-g194793-d12345678"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.ctaBtn} ${styles.ctaBtnTripadvisor}`}
        >
          <span className={styles.ctaStars}>⭐⭐⭐⭐⭐</span>
          <span className={styles.ctaLabel}>Recensisci su TripAdvisor</span>
        </a>
      </div>
    </div>
  );
}
