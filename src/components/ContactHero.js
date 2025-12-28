import React from 'react';
import styles from '@/styles/ContactHero.module.css';

const ContactHero = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.leftColumn}>
          <div className={styles.titleContainer}>
            <span className={styles.title}>Contact</span>
            <div className={styles.orangeLine}></div>
          </div>
          <div className={styles.heading}>
            <h1 className={styles.mainTitle}>We'd love to hear from you</h1>
          </div>
        </div>
        <div className={styles.rightColumn}>
          <div className={styles.description}>
            From four cities, with a team of industry professionals, we work for businesses all over the world.
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
