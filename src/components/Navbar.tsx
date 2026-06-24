import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={`${styles.header} glass-dark`}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">
            Mari <span>&amp;</span> Muddichi
          </Link>
        </div>
        <nav className={styles.nav}>
          <Link href="/menu" className={styles.navLink}>
            Menu
          </Link>
          <Link href="/reservations" className={styles.navLink}>
            Reservations
          </Link>
        </nav>
      </div>
    </header>
  );
}
