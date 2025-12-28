import React from 'react';
import styles from '@/styles/WhoWeAre.module.css';

const WhoWeAre = () => {
  return (
    <section className={styles.elementorSection}>
      <div className={styles.elementorContainer}>
        
        {/* Column 1: Who We Are */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol33}`}>
          <div className={styles.elementorWidgetWrap}>
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                <h3>Who We Are</h3>
              </div>
            </div>
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                <p>As a national leader in our industry, Konstruktion is revolutionizing what you expect from a contractor.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Our Mission */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol33}`}>
          <div className={styles.elementorWidgetWrap}>
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                <h3>Our Mission</h3>
              </div>
            </div>
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                <p>To integrate the entire building lifecycle into a seamless platform to redefine how the world builds.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3: Core Values */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol33}`}>
          <div className={styles.elementorWidgetWrap}>
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                <h3>Core Values</h3>
              </div>
            </div>
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                <p>Passion. Integrity. Hard work. Professionalism. Caring.</p>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default WhoWeAre;