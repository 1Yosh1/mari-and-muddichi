import Link from "next/link";
import styles from "./Navbar.module.css";

import { LogoMark } from "./LogoMark";
import DeliveryDropdown from "./DeliveryDropdown";

export default function Navbar() {
  return (
    <header className={`${styles.header} glass-dark`}>
      <div className={styles.container}>
        {/* Logo / Brand */}
        <div className={styles.logo}>
          <Link href="/" className={styles.logoLink} aria-label="Mari & Muddichi — Homepage">
            <LogoMark style={{ width: 45, height: 'auto', color: 'var(--color-white)' }} />
            <span className={styles.logoText}>
              Mari <em>&amp;</em> Muddichi
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav className={styles.nav} aria-label="Navigation principale">
          <Link href="/menu" className={styles.navLink}>
            <span>Menù</span>
            <span className={styles.navEn}>Menu</span>
          </Link>
          <Link href="/reservations" className={styles.navLink}>
            <span>Prenota</span>
            <span className={styles.navEn}>Book</span>
          </Link>
          <DeliveryDropdown 
            trigger={
              <div className={`${styles.navLink} ${styles.navCta}`} style={{ cursor: 'pointer' }}>
                <span>Delivery</span>
                <span className={styles.navEn}>Order</span>
              </div>
            }
          />
        </nav>
      </div>
    </header>
  );
}
