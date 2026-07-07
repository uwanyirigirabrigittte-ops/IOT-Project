import Link from 'next/link';
import styles from './home.module.css';

export default function HomePage() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.heroBox}>
          <h1 className={styles.title}>Smart Hardware Innovation</h1>
         
          <div className={styles.textLine} style={{ width: '30%' }}></div>
          
          <p className={styles.actualBio}>
            Welcome to HERckers website. We are dedicated to creating technical, circular hardware and data solutions designed to safely handle, verify, and re-introduce energy resources into local sustainable infrastructures.
          </p>
          
          <Link href="/team" className={styles.ctaButton}>Learn About Our Team</Link>
        </div>
      </div>
    </section>
  );
}
