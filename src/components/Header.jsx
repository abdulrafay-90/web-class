import styles from './Header.module.css';

export default function Header() {
  console.log('Header component rendered');

  return (
    <header className={styles.header} data-component="Header">
      <div className={styles.inner}>
        <div>
          <h1 className={styles.title}>Todo Manager</h1>
          <p className={styles.tagline}>Plan your day, one task at a time</p>
        </div>
        <span className={styles.date}>Saturday, 5 December 2026</span>
      </div>
    </header>
  );
}
