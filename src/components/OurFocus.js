import React from 'react';
import styles from '@/styles/OurFocus.module.css';

const OurFocus = () => {
  return (
    <section className={styles.ourFocusSection}>
      <div className={styles.container}>
        <div className={styles.column}>
          <div className={styles.widgetWrap}>
            {/* Icon Box Widget */}
            <div className={`${styles.elementorElement} ${styles.elementorPositionRight} ${styles.slideInUp}`}>
              <div className={styles.widgetContainer}>
                <div className={styles.iconBoxWrapper}>
                  <div className={styles.iconBoxIcon}>
                    <span className={styles.elementorIcon}>
                      <i className={styles.vamtamThemeLineTitles}></i>
                    </span>
                  </div>
                  <div className={styles.iconBoxContent}>
                    <span className={styles.iconBoxTitle}>
                      <span>Our Focus</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Heading Widget */}
            <div className={`${styles.elementorElement} ${styles.widgetHeading} ${styles.slideInUp}`}>
              <div className={styles.widgetContainer}>
                <h2 className={styles.headingTitle}>
                  Flexible, focused and innovative: we're focused on achieving your project vision and business goals.
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurFocus;
